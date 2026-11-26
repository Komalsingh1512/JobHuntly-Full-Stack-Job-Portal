import JobPost1 from '@/assets/images/featured-jobs/meta.png';
import JobPost2 from '@/assets/images/featured-jobs/netflix.png';
import JobPost3 from '@/assets/images/featured-jobs/microsoft.png';
import JobPost4 from '@/assets/images/featured-jobs/reddit.png';
import JobPost5 from '@/assets/images/featured-jobs/google.png';
import JobPost6 from '@/assets/images/featured-jobs/spotify.png';
import companyImage1 from '@/assets/images/latest-jobs/company.jpg';
import companyImage2 from '@/assets/images/latest-jobs/company2.jpg';
import companyImage3 from '@/assets/images/latest-jobs/company3.jpg';
import companyImage4 from '@/assets/images/latest-jobs/company4.jpg';
import companyImage5 from '@/assets/images/latest-jobs/company5.jpg';
import companyImage6 from '@/assets/images/latest-jobs/company6.jpg';
import companyImage7 from '@/assets/images/latest-jobs/company7.jpg';
import companyImage8 from '@/assets/images/latest-jobs/company8.jpg';

const jobLogos = {
  metamask: JobPost1,
  netflix: JobPost2,
  microsoft: JobPost3,
  reddit: JobPost4,
  google: JobPost5,
  spotify: JobPost6,
  company1: companyImage1,
  company2: companyImage2,
  company3: companyImage3,
  company4: companyImage4,
  company5: companyImage5,
  company6: companyImage6,
  company7: companyImage7,
  company8: companyImage8,
};

export function attachJobLogo(job) {
  return {
    ...job,
    logo: jobLogos[job.logoKey] || JobPost1,
  };
}
