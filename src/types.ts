export interface ProjectItem {
  id: string;
  title: string;
  kicker: string;
  lead: string;
  image: string;
  alt: string;
  details: {
    heading: string;
    body: string;
  }[];
}
