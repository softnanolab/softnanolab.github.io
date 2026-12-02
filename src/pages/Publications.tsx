import { publications, getFeaturedPublications } from '../data/publications';
import PublicationItem from '../components/PublicationItem';

const Publications = () => {
  const featured = getFeaturedPublications();
  return (
    <>
      <h2 className="section-title">Featured Publications</h2>
      <div className="publications-list">
        {featured.map((pub, index) => (
          <PublicationItem key={pub.id} pub={pub} index={index} />
        ))}
      </div>

      <h2 className="section-title">All Publications</h2>
      <div className="publications-list">
        {publications.map((pub, index) => (
          <PublicationItem key={pub.id} pub={pub} index={index} />
        ))}
      </div>
    </>
  );
};

export default Publications;
