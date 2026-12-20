import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import AraamiImg from '../assets/Araami.png';
import MadhavenergyImg from '../assets/madhavenergy.png';
import SparowtechImg from '../assets/Sparowtech.png';
import HeerImg from '../assets/Heer.png';
import BioImg from '../assets/Bio.png';
import EECNRImg from '../assets/E&E Construction & Remodel.png';
import OxygenAbsorbersImg from '../assets/Oxygen Absorbers.png';
import PharmaDesiccantImg from '../assets/PharmaDesiccant.png';
import BotanicalPlasticsImg from '../assets/Botanicalplastics.png';
import ContilImg from '../assets/Contil From The Earth.png';
import BeautyAcademyImg from '../assets/Beauty Academy .png';
import DesiccantPakImg from '../assets/Desiccant Pak.png';
import AloisImg from '../assets/ALOIS Solutions.png';
import VervexMedia from '../assets/VervexMedia.png';
import RmvIndiaImg from '../assets/RMV India.png';
import RmvCareersImg from '../assets/RMV India Careers.png';
import GlobalIndusImg from '../assets/Global Indus.png';
import GlobalPtfeImg from '../assets/Global PTFE Lining.png';
import SalviFastenersImg from '../assets/Salvi Fasteners.png';
import TanroopImg from '../assets/Tanroop.png';
import SharvikImg from '../assets/Sharvik Industries.png';

const Portfolio = () => {
  const [showAll, setShowAll] = useState(false);
  const projects = [
    {
      title: 'RMV India',
      description: 'Built a responsive IT services site for infrastructure, cloud, and managed support.',
      image: RmvIndiaImg,
      tags: ['IT Services', 'PHP', 'Responsive'],
      link: 'https://rmvindia.in/',
      featured: false
    },
    {
      title: 'RMV India Careers (CRM)',
      description: 'Built a careers portal and hiring CRM for openings, applicants, and recruitment.',
      image: RmvCareersImg,
      tags: ['CRM', 'PHP', 'Recruitment'],
      link: 'https://careers.rmvindia.in/',
      featured: false
    },
    {
      title: 'Global Indus',
      description: 'Developed a process-equipment site for chemical plants, products, and industrial solutions.',
      image: GlobalIndusImg,
      tags: ['Industrial', 'PHP', 'Catalog'],
      link: 'https://globalindus.in/',
      featured: false
    },
    {
      title: 'Global PTFE Lining',
      description: 'Built a product site for PTFE lined pipes, fittings, valves, and fluoropolymer systems.',
      image: GlobalPtfeImg,
      tags: ['Product Site', 'PHP', 'Manufacturing'],
      link: 'https://www.globalptfelining.com/',
      featured: false
    },
    {
      title: 'Salvi Fasteners',
      description: 'Developed a WordPress catalog for bolts, nuts, washers, and custom fasteners.',
      image: SalviFastenersImg,
      tags: ['WordPress', 'Catalog', 'PHP'],
      link: 'https://www.salvifasteners.com/',
      featured: false
    },
    {
      title: 'Tanroop',
      description: 'Built an ethnic-wear store with collections, product pages, pricing, and checkout.',
      image: TanroopImg,
      tags: ['E-commerce', 'React', 'Fashion'],
      link: 'https://tanroop.com/',
      featured: false
    },
    {
      title: 'Sharvik Industries',
      description: 'Built an e-commerce site for Sharvilon stationery, school supplies, and bulk enquiries.',
      image: SharvikImg,
      tags: ['E-commerce', 'React', 'Stationery'],
      link: 'https://www.sharvikindustries.com/',
      featured: false
    },
    {
      title: 'VervexMedia LLP.',
      description: 'Built a patient-acquisition site for medical practices, with ads and a clear booking flow.',
      image: VervexMedia,
      tags: ['Marketing', 'JavaScript', 'Lead Gen'],
      link: 'https://vervexmedia.com/',
      featured: false
    },
    {
      title: 'Sparowtech Solutions',
      description: 'Built the SparowTech site for branding, web design, apps, marketing, and IT consulting.',
      image: SparowtechImg,
      tags: ['Agency', 'React', 'UI/UX'],
      link: 'https://www.sparowtech.com/',
      featured: false
    },
    {
      title: 'Araami-Ecommerce',
      description: 'Built a WordPress store with product management, secure payments, and an admin dashboard.',
      image: AraamiImg,
      tags: ['WordPress', 'WooCommerce', 'E-commerce'],
      link: 'https://araami.com/',
      featured: true
    },
    {
      title: 'Madhav Energy',
      description: 'Built a solar energy site with EPC services, a project gallery, and an inquiry form.',
      image: MadhavenergyImg,
      tags: ['Solar', 'PHP', 'Inquiry Form'],
      link: 'https://www.madhavenergy.com/',
      featured: true
    },

    {
      title: 'Heertel Services',
      description: 'Built a telecom site for wholesale VoIP, MNO services, and business consulting.',
      image: HeerImg,
      tags: ['Telecom', 'PHP', 'Corporate'],
      link: 'https://heerteleservices.com/',
      featured: false
    },
    {
      title: 'Bioelixer Renewables',
      description: 'Built a clean-energy site covering biofuels, compressed biogas, and solar solutions.',
      image: BioImg,
      tags: ['WordPress', 'Clean Energy', 'Corporate'],
      link: 'https://bioelixerrenewables.com/',
      featured: false
    },
    {
      title: 'E&E Construction & Remodel',
      description: 'Built a construction site with services, a project gallery, and a clear project inquiry path.',
      image: EECNRImg,
      tags: ['WordPress', 'Construction', 'Gallery'],
      link: 'https://eandecnr.com/',
      featured: false
    },
    {
      title: 'Oxygen Absorbers',
      description: 'Built a product site for oxygen and desiccant packets used in food packaging.',
      image: OxygenAbsorbersImg,
      tags: ['Product Site', 'PHP', 'Packaging'],
      link: 'https://www.oxygen-absorbers.com/',
      featured: false
    },
    {
      title: 'PharmaDesiccant',
      description: 'Built a packaging site for medicines, nutraceuticals, and diagnostic products.',
      image: PharmaDesiccantImg,
      tags: ['Product Site', 'PHP', 'Pharma'],
      link: 'https://www.pharmadesiccants.com/',
      featured: false
    },
    {
      title: 'Botanical Plastics',
      description: 'Built a sustainability site for eco-machinery, biodegradable materials, and green manufacturing.',
      image: BotanicalPlasticsImg,
      tags: ['Corporate', 'PHP', 'Sustainability'],
      link: 'https://botanicalplastics.com/',
      featured: false
    },
    {
      title: 'Contil From The Earth',
      description: 'Built an export site for pulses, spices, flour, and other grocery products.',
      image: ContilImg,
      tags: ['Export', 'ASP.NET', 'Food'],
      link: 'https://contilgroup.com/',
      featured: false
    },
    {
      title: 'GCSC Beauty Academy',
      description: 'Built an academy site for beauty training, salon courses, and student enrollment.',
      image: BeautyAcademyImg,
      tags: ['Education', 'PHP', 'Academy'],
      link: 'https://gcscbeautyacademy.in/',
      featured: false
    },
    {
      title: 'Magnam',
      description: 'Built a project site for dairy and food processing plants and production lines.',
      image: DesiccantPakImg,
      tags: ['Industrial', 'PHP', 'Dairy'],
      link: 'https://www.magnam.in/',
      featured: false
    },
    {
      title: 'ALOIS Solutions',
      description: 'Built a services site for staffing, MSP support, payroll, and IT consulting.',
      image: AloisImg,
      tags: ['React', 'Staffing', 'Corporate'],
      link: 'https://aloissolutions.com/',
      featured: false
    }
  ];

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  const handleProjectClick = (link: string) => {
    window.open(link, '_blank');
  };

  return (
    <section id="portfolio" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">My Work</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            A selection of projects I've worked on recently
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {visibleProjects.map((project, index) => (
            <Card
              key={index}
              className={`group flex h-full flex-col shadow-card border border-border/20 bg-card/80 backdrop-blur overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-0.5 ${
                project.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}

              onClick={() => handleProjectClick(project.link)}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <CardContent className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3 min-h-[4.5rem]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="bg-primary/10 text-primary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="ghost"
                  className="mt-auto w-full justify-between group-hover:bg-primary group-hover:text-white transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProjectClick(project.link);
                  }}
                >
                  Launch Project
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 text-lg font-semibold hover-scale hover-target"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? 'Show Less' : 'View More Projects'}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;