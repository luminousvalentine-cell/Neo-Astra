import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import {
  NopmError,
  createDescriptor,
  formatPackageId,
  type DependencyRequest,
  type PackageDescriptor,
  type PackageId,
  parseDependencyRequest,
} from "./index.js";
import { packageDirectory, readProject, type ProjectManifest } from "./project.js";

export function resolvePathPackage(
  projectRoot: string,
  id: PackageId,
): PackageDescriptor {
  if (id.source !== "path" || id.path === null) {
    throw new NopmError("NP0011", "Expected a path package ID.", formatPackageId(id));
  }
  const directory = packageDirectory(projectRoot, id);
  if (!existsSync(directory)) {
    throw new NopmError(
      "NP0011",
      `Path package '${id.path}' does not exist.`,
      id.path ?? formatPackageId(id),
    );
  }

  let project: ProjectManifest;
  try {
    project = readProject(directory, { requireTargets: false });
  } catch (error) {
    throw new NopmError(
      "NP0011",
      `Unable to read path package '${formatPackageId(id)}': ${error instanceof Error ? error.message : String(error)}`,
      formatPackageId(id),
      { cause: error },
    );
  }

  const dependencies: Record<string, string> = {};
  for (const dependency of project.dependencies) {
    dependencies[dependency.alias] = dependency.request.spec;
  }

  const descriptorId = Object.freeze({
    ...id,
    name: project.packageName ?? id.name,
  });

  return createDescriptor({
    id: descriptorId,
    dependencies,
    targets: project.targets.map((target) => target.name),
    capabilities: project.capabilities,
    resolved: id.path,
    integrity: hashPathPackage(directory),
    lifecycleScripts: hasLifecycleScripts(directory),
  });
}

function hasLifecycleScripts(directory: string): boolean {
  const manifestPath = join(directory, "core.json");
  if (!existsSync(manifestPath)) return false;
  return /"scripts"\s*:\s*\{[^}]*"postinstall"/u.test(readFileSync(manifestPath, "utf8"));
}

export function hashPathPackage(
  directory: string,
  excluded: readonly string[] = [],
): string {
  const files: string[] = [];
  const visit = (current: string): void => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (excluded.includes(entry.name)) continue;
      const full = join(current, entry.name);
      if (entry.isDirectory()) visit(full);
      else if (entry.isFile()) files.push(full);
    }
  };
  visit(resolve(directory));
  files.sort((left, right) => (left < right ? -1 : left > right ? 1 : 0));
  const hash = createHash("sha256");
  for (const file of files) {
    hash.update(relative(directory, file).replaceAll("\\", "/"));
    hash.update("\0");
    hash.update(readFileSync(file));
  }
  return `sha256:${hash.digest("hex")}`;
}

export function pathDependencies(descriptor: PackageDescriptor): DependencyRequest[] {
  return Object.entries(descriptor.dependencies)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([alias, spec]) => parseDependencyRequest(alias, spec));
}
