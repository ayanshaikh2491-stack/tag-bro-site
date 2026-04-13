// Mock database for local development without Supabase
// This provides a simple in-memory data store

class MockDatabase {
  private data: Record<string, Record<string, any>> = {};

  async collection(name: string) {
    if (!this.data[name]) {
      this.data[name] = {};
    }
    const collection = this.data[name];

    return {
      doc: (id: string) => ({
        exists: !!collection[id],
        data: () => collection[id] || null,
        get: async () => ({
          exists: !!collection[id],
          data: () => collection[id] || null,
        }),
        set: async (data: any) => {
          collection[id] = { ...data, id };
          return { id };
        },
        delete: async () => {
          delete collection[id];
        },
      }),
      where: (field: string, operator: string, value: any) => ({
        get: async () => {
          const results = Object.entries(collection).filter(([id, doc]: [string, any]) => {
            if (operator === '==' && doc[field] === value) return true;
            if (operator === 'array-contains' && doc[field]?.includes(value)) return true;
            return false;
          });
          return {
            docs: results.map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc })),
            empty: results.length === 0,
          };
        },
        orderBy: () => ({
          limit: (n: number) => ({
            get: async () => {
              const all = await Promise.resolve({
                docs: Object.entries(collection).map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc })),
              });
              return {
                docs: all.docs.slice(0, n),
                empty: n > 0 && all.docs.length === 0,
              };
            },
          }),
        }),
        limit: (n: number) => ({
          get: async () => {
            const all = await Promise.resolve({
              docs: Object.entries(collection).map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc })),
            });
            return {
              docs: all.docs.slice(0, n),
              empty: n > 0 && all.docs.length === 0,
            };
          },
        }),
      }),
      orderBy: (field: string, direction?: string) => ({
        limit: (n: number) => ({
          get: async () => {
            const docs = Object.entries(collection).map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc }));
            return {
              docs: docs.slice(0, n),
              empty: n > 0 && docs.length === 0,
            };
          },
        }),
        where: (field2: string, operator: string, value: any) => ({
          limit: (n: number) => ({
            get: async () => {
              const filtered = Object.entries(collection)
                .filter(([id, doc]: [string, any]) => doc[field2] === value)
                .map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc }));
              return {
                docs: filtered.slice(0, n),
                empty: n > 0 && filtered.length === 0,
              };
            },
          }),
        }),
      }),
      limit: (n: number) => ({
        get: async () => {
          const docs = Object.entries(collection).map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc }));
          return {
            docs: docs.slice(0, n),
            empty: n > 0 && docs.length === 0,
          };
        },
      }),
      get: async () => {
        const docs = Object.entries(collection).map(([id, doc]: [string, any]) => ({ ...doc, id, data: () => doc }));
        return {
          docs,
          empty: docs.length === 0,
        };
      },
    };
  }
}

// Use mock database for development
export const getDb = () => Promise.resolve(new MockDatabase());