// Experience entries are authored as a flat, editable object (company,
// role, period, image, desc). These helpers derive the extra fields the
// experience pages and menu need, without forcing every entry to hand-define
// an id, link or image gallery.
export function slugifyExperience(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getExperienceId(job = {}) {
  return job.id || slugifyExperience(job.company || job.role || 'experience');
}

export function getExperienceLink(job = {}) {
  return job.link || `/experience/${getExperienceId(job)}`;
}

export function getExperienceParagraphs(job = {}) {
  if (Array.isArray(job.details) && job.details.length) {
    return job.details;
  }

  if (Array.isArray(job.desc)) {
    return job.desc;
  }

  if (typeof job.desc === 'string' && job.desc.trim()) {
    return job.desc
      .split(/\n+/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
  }

  return [];
}

export function getExperienceImages(job = {}) {
  if (Array.isArray(job.images) && job.images.length) {
    return job.images;
  }

  if (job.image) {
    return [{ src: job.image, tag: 'big', isRight: false }];
  }

  return [];
}

export function normalizeExperience(job = {}) {
  const id = getExperienceId(job);

  return {
    ...job,
    id,
    title: job.title || job.company || job.role || 'Experience',
    link: getExperienceLink(job),
    images: getExperienceImages(job),
    details: getExperienceParagraphs(job),
  };
}

export function normalizeExperienceList(list = []) {
  return Array.isArray(list) ? list.map(normalizeExperience) : [];
}

export default normalizeExperience;
