import { Project } from '../model/index.js';

function sanitize(projectDoc) {
  const { __v, ...rest } = projectDoc.toObject();
  return rest;
}

export async function createProject({ name, description, status }, ownerId) {
  if (!name) throw new Error('Name is required');
  const project = await Project.create({ name: name.trim(), description: (description||'').trim(), status, owner: ownerId });
  return sanitize(project);
}

export async function listProjects(ownerId, role) {
  const filter = role === 'admin' ? {} : { owner: ownerId };
  const projects = await Project.find(filter).sort({ createdAt: -1 });
  return projects.map(sanitize);
}

export async function getProject(id, ownerId, role) {
  const project = await Project.findById(id);
  if (!project) return null;
  if (role !== 'admin' && project.owner.toString() !== ownerId) return null;
  return sanitize(project);
}

export async function updateProject(id, ownerId, role, data) {
  const project = await Project.findById(id);
  if (!project) return null;
  if (role !== 'admin' && project.owner.toString() !== ownerId) return null;

  if (data.name !== undefined) project.name = data.name.trim();
  if (data.description !== undefined) project.description = data.description.trim();
  if (data.status !== undefined) project.status = data.status;
  await project.save();
  return sanitize(project);
}

export async function deleteProject(id, ownerId, role) {
  const project = await Project.findById(id);
  if (!project) return false;
  if (role !== 'admin' && project.owner.toString() !== ownerId) return false;
  await project.deleteOne();
  return true;
}
