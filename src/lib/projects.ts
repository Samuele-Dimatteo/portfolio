interface Ranked {
  data: { order: number; featured: boolean };
}

export const sortByOrder = <T extends Ranked>(projects: readonly T[]) =>
  projects.toSorted((a, b) => a.data.order - b.data.order);

export const pickFeatured = <T extends Ranked>(projects: readonly T[], count = 3) =>
  sortByOrder(projects.filter((project) => project.data.featured)).slice(0, count);
