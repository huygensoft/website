import { describe, expect, it } from 'vitest';
import firebase from '../../firebase.json';
import { getService, getServicesForCategory, serviceCategories, servicePath, services } from './services';

describe('services', () => {
  it('keeps all 21 addresses, each with a redirect from the previous website', () => {
    expect(services).toHaveLength(21);
    const targets = firebase.hosting.redirects.filter((item) => item.source?.startsWith('/services/')).map((item) => item.destination);
    expect(targets.sort()).toEqual(services.map(servicePath).sort());
  });

  it('groups every service and gives it complete text', () => {
    expect(serviceCategories.flatMap((category) => getServicesForCategory(category.id))).toHaveLength(21);
    for (const service of services) {
      expect(service.title && service.summary && service.includes.length).toBeTruthy();
      expect(getService(service.category, service.slug)).toBe(service);
    }
  });
});
