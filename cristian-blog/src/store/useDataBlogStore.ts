import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import {database} from '../firebase/setup';

import {
  collection,
  getDocs,
  QuerySnapshot,
  type DocumentData,
} from 'firebase/firestore';

export type DataBlogType = {
  id: string;
  category: string;
  /** Milliseconds since epoch, or null when the document has no date. */
  createdAt: number | null;
  description: string;
  example_link?: string;
  posted_by?: string;
  title: string;
};

type DataBlogStoreType = {
  dataBlog: DataBlogType[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
  setDataBlog: () => Promise<void>;
};

const useDataBlogStore = create<DataBlogStoreType>()(
  devtools((set, get) => ({
    dataBlog: [],
    loading: false,
    loaded: false,
    error: null,
    setDataBlog: async () => {
      if (get().loading || get().loaded) return;
      set({loading: true, error: null});
      const posts = await fetchDataBlog('blog-data');
      if (posts) {
        // Newest first; posts without a date go last.
        posts.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
        set({dataBlog: posts, loading: false, loaded: true});
      } else {
        set({
          loading: false,
          error: 'The posts could not be loaded. Please try again later.',
        });
      }
    },
  }))
);

const fetchDataBlog = async (
  collectionName: string
): Promise<DataBlogType[] | null> => {
  try {
    const querySnapshot: QuerySnapshot<DocumentData> = await getDocs(
      collection(database, collectionName)
    );

    const posts: DataBlogType[] = [];

    querySnapshot.forEach((doc) => {
      const docData = doc.data();
      posts.push({
        id: doc.id,
        category: docData.category || 'General',
        createdAt: docData.created_at?.toDate?.().getTime() ?? null,
        description: docData.description || '',
        example_link: docData.example_link || '',
        posted_by: docData.posted_by || '',
        title: docData.title || 'Untitled',
      });
    });

    return posts;
  } catch (error) {
    console.error('Error fetching documents: ', error);
    return null;
  }
};

export default useDataBlogStore;
