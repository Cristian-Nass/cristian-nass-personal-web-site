import {useEffect} from 'react';

const SITE = 'Cristian Nass — Blog';

const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : SITE;
  }, [title]);
};

export default useDocumentTitle;
