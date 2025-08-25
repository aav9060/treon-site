import React from 'react';
import './styles/staff.css';

const Card = ({ image, title, description }) => (
  <div className="card">
    <img src={image} alt={title} className="card-image" />
    <div className="card-content">
      <h2 className="card-title">{title}</h2>
      <p className="card-description">{description}</p>
    </div>
  </div>
);

const Cards = () => {
  const data = [
    {
      image: 'src/assets/images/HarryTreon.webp',
      title: 'Dr. Harry Treon',
      description: 'Dr. Harry Treon has been a private practice owner since graduating from Boston University’s Henry M. Goldman School of Medicine in 1993. At the time of graduation, Dr. Treon had 3 young children, with a 4th on the way, and was thus eager to start practicing. The rest is history. Dr. Treon has now been the proud owner of Dental Collaborative for nearly 30 years.  Dr. Treon has recently furthered his ownership by opening a new state-of-the-art practice in the South End (Smile Craft). With the help of his 3rd son Dr. Christopher Treon, the father-son duo, has the time to manage the two locations.',
    },
    {
      image: 'src/assets/images/ChrisTreon.webp',
      title: 'Dr. Chris Treon',
      description: 'Dr. Christopher Treon, graduated from the University of New Hampshire  with a bachelor’s degree in Psychology. While at UNH, he co-founded the Dental Brigade group whose mission was to help service communities in Panama that had little to no access to dental treatment. In this pursuit, he helped recruit over 15 college students, 2 licensed and practicing general dentists, and 1 registered dental hygienist. In just 4 days, the group was responsible for providing dental care and education to over 800 underprivileged patients. Dr. Chris greatly enjoyed his service trip and looks forward to volunteering on several trips in the future.',
    }
  ];

  return (
    <>
    <div id="staff-header" className="staff-header">
    <h2 className = "staff-subtitle">Come and meet our</h2>
    <h1>Doctors</h1>
    <div className="cards-container">
      {data.map((item, index) => (
        <Card key={index} {...item} />
      ))}
    </div>
    </div>
    <div className="mobile-staff">
      <img src="src/assets/images/bothDoctors.webp" alt="Staff Mobile" className="mobile-staff-image" />
      <h2>Dentistry is our</h2>
      <h1>Family Business</h1>
      <p>Drs. Harry P. Treon and Christopher Treon are a dedicated father-son team committed to delivering exceptional, personalized dental care. With nearly 30 years of experience, Dr. Harry Treon has established a trusted practice built on excellence. Since graduating with Honors from Boston University in 2019, Dr. Christopher Treon has brought a modern approach, using the latest technology to tailor treatments to each patient’s unique needs. Together, they combine passion, expertise, and compassion to provide respectful, individualized care that achieves both functional and esthetic results.</p>
      </div>
    </>
  );
};

export default Cards;
