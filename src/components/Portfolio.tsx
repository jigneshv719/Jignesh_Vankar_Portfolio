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
import NitricAcidImg from '../assets/Nitric Acid.png';
import BeautyAcademyImg from '../assets/Beauty Academy .png';
import SachiInteriorImg from '../assets/Sachi  Interior.png';
import DesiccantPakImg from '../assets/Desiccant Pak.png';
import AloisImg from '../assets/ALOIS Solutions.png';
import JalaramLabelsImg from '../assets/Jalaram labels India.png';
import KaljiDiagnosisImg from '../assets/Kalji Diagnosis Centre.png';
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
      description: 'Built a responsive IT services website for RMV India covering infrastructure, cloud, network security, and managed support.',
      image: RmvIndiaImg,
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://rmvindia.in/',
      featured: false
    },
    {
      title: 'RMV India Careers (CRM)',
      description: 'Built a careers portal and hiring CRM for RMV India to publish openings, guide applicants, and manage recruitment.',
      image: RmvCareersImg,
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://careers.rmvindia.in/',
      featured: false
    },
    {
      title: 'Global Indus',
      description: 'Developed a process-equipment website for Global Antico showcasing turnkey chemical plants, products, and industrial solutions.',
      image: GlobalIndusImg,
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://globalindus.in/',
      featured: false
    },
    {
      title: 'Global PTFE Lining',
      description: 'Built a product website for PTFE lined pipes, fittings, valves, and fluoropolymer systems used in corrosive industries.',
      image: GlobalPtfeImg,
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://www.globalptfelining.com/',
      featured: false
    },
    {
      title: 'Salvi Fasteners',
      description: 'Developed a WordPress catalog site for Salvi Fasteners covering bolts, nuts, washers, and custom industrial fasteners.',
      image: SalviFastenersImg,
      tags: ['WordPress', 'PHP'],
      link: 'https://www.salvifasteners.com/',
      featured: false
    },
    {
      title: 'Tanroop',
      description: 'Built an e-commerce store for Tanroop ethnic wear with collections, product pages, pricing, and checkout.',
      image: TanroopImg,
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://tanroop.com/',
      featured: false
    },
    {
      title: 'Sharvik Industries',
      description: 'Built an e-commerce site for Sharvik Industries showcasing Sharvilon stationery, school supplies, and bulk enquiries.',
      image: SharvikImg,
      tags: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://www.sharvikindustries.com/',
      featured: false
    },
    {
      title: 'VervexMedia LLP.',
      description: 'Built a patient-acquisition website for VerveX Media, helping independent medical practices grow through ads and a clear booking flow.',
      image: VervexMedia,
      tags: ['WordPress', 'PHP'],
      link: 'https://vervexmedia.com/',
      featured: false
    },
    {
      title: 'Sparowtech Solutions',
      description: 'Built the current SparowTech site for branding, web design, mobile apps, UI/UX, digital marketing, and IT consulting in Vadodara.',
      image: SparowtechImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.sparowtech.com/',
      featured: false
    },
    {
      title: 'Araami-Ecommerce',
      description: 'Built a WordPress e-commerce website with admin dashboard, secure payments, and product management features.',
      image: AraamiImg,
      tags: ['WordPress', 'PHP', 'JavaScript'],
      link: 'https://araami.com/',
      featured: true
    },
    {
      title: 'Madhav Energy',
      description: 'Clean and modern solar energy site highlighting EPC services, a detailed project gallery, and PHPMailer-integrated inquiry form..',
      image: MadhavenergyImg, // <-- Use the imported variable
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.madhavenergy.com/',
      featured: true
    },

    {
      title: 'Heertel Services',
      description: 'Built a telecommunications website for Heer TeleServices covering wholesale VoIP, MNO services, and business consulting.',
      image: HeerImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://heerteleservices.com/',
      featured: false
    },
    {
      title: 'Bioelixer Renewables',
      description: 'Bioelixer Renewables is a Ghaziabad based clean energy company advancing sustainability through biofuels (ethanol), compressed biogas (CBG), and solar energy solutions for communities worldwide.',
      image: BioImg,
      tags: ['WordPress', 'PHP'],
      link: 'https://bioelixerrenewables.com/',
      featured: false
    },
    {
      title: 'E&E Construction & Remodel',
      description: 'Built a construction and remodeling website for E&E, with services, a project gallery, and a clear way to start a project.',
      image: EECNRImg,
      tags: ['WordPress', 'PHP'],
      link: 'https://eandecnr.com/',
      featured: false
    },
    {
      title: 'Oxygen Absorbers',
      description: 'Oxygen-Absorbers.com is a U.S.-based supplier of oxygen and desiccant packets—such as their "OxySorb" line—designed to extend shelf life and maintain freshness in food packaging by safely removing oxygen. ',
      image: OxygenAbsorbersImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.oxygen-absorbers.com/',
      featured: false
    },
    {
      title: 'PharmaDesiccant',
      description: 'Pharma Desiccants offers USFDA-approved packaging to protect medicines, nutraceuticals, and diagnostics.',
      image: PharmaDesiccantImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.pharmadesiccants.com/',
      featured: false
    },
    {
      title: 'Botanical Plastics',
      description: 'Botanical Plastics provides sustainable solutions with eco-machinery, biodegradable materials, and turnkey green manufacturing services',
      image: BotanicalPlasticsImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://botanicalplastics.com/',
      featured: false
    },
    {
      title: 'Contil From The Earth',
      description: 'Contil India Ltd. (Contil Group) is a trusted exporter and processor of premium pulses, spices, flour, and other grocery products, delivering high-quality food items globally. ',
      image: ContilImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://contilgroup.com/',
      featured: false
    },
    {
      title: 'Acid Distributor (Static)',
      description: 'NitricAcid.in is a B2B platform providing high-quality nitric acid and chemical solutions for industrial applications across India.',
      image: NitricAcidImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.nitricacid.in/',
      featured: false
    },
    {
      title: 'GCSC Beauty Academy',
      description: 'GCSC Beauty Academy in Vadodara offers comprehensive professional training in beauty and salon services—including makeup, nails, mehndi, hairstyling, and salon management—designed to empower students with real-world skills.',
      image: BeautyAcademyImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://gcscbeautyacademy.in/',
      featured: false
    },
    {
      title: "Sachi's Interior Concept",
      description: 'Sachi Parikh (via sachiparikh.in) is the portfolio site of a professional interior designer and space planner crafting bespoke residential and commercial environments.',
      image: SachiInteriorImg,
      tags: ['WordPress', 'JavaScript', 'PHP'],
      link: 'https://sachiparikh.in/',
      featured: false
    },
    {
      title: 'Magnam',
      description: 'Built a project website for Magnam covering dairy and food processing plants, including milk, butter, ice cream, paneer, curd, and ghee lines.',
      image: DesiccantPakImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.magnam.in/',
      featured: false
    },
    {
      title: 'ALOIS Solutions',
      description: 'Alois Solutions is a global talent and IT services provider delivering staffing, MSP support, payroll, and consulting solutions across the US, UK, India, Australia, and beyond.',
      image: AloisImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://aloissolutions.com/',
      featured: false
    },
    {
      title: 'Jalaram labels India',
      description: 'Jalaram Labels is a Vadodara-based manufacturer and supplier of high-quality barcode ribbons, thermal labels, printed and self-adhesive labels, and barcode printers.',
      image: JalaramLabelsImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://www.jalaramlabels.com/',
      featured: false
    },
    {
      title: 'Kalji Diagnosis Centre',
      description: 'Kalji Diagnosis Center (Vadodara) provides 24×7 advanced diagnostic imaging and intervention services—including MRI, CT scan, X-Ray, USG, 2D-3D Echo, and portable diagnostics with in-house pathology and ambulance support. ',
      image: KaljiDiagnosisImg,
      tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
      link: 'https://kaljidiagnosiscenter.com/',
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
              className={`group shadow-card hover-scale border border-border/20 bg-card/80 backdrop-blur overflow-hidden cursor-pointer ${
                project.featured ? 'md:col-span-2 lg:col-span-1' : ''
              }`}

              onClick={() => handleProjectClick(project.link)}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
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
                  className="w-full justify-between group-hover:bg-primary group-hover:text-white transition-colors"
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