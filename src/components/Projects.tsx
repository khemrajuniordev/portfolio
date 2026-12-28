import { ExternalLink, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiWordpress,
  SiSupabase,
  SiSqlite,
  SiReactrouter,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiHtml5,
} from "react-icons/si";
import crmOperadoraSaude from "@/assets/crm-operadora-saude.png";
import innovaSaude from "@/assets/innova-saude.png";
import nativaFacil from "@/assets/nativa-facil.jpg";
import liveSchemaStudio from "@/assets/liveschema-studio.png";
import gestaoTi from "@/assets/gestao-ti.png";
import mediRoom from "@/assets/mediroom.png";

// Map technology names to their icons and colors
const techIcons: Record<string, { icon: React.ElementType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  Supabase: { icon: SiSupabase, color: "#3ECF8E" },
  Vite: { icon: SiVite, color: "#646CFF" },
  WordPress: { icon: SiWordpress, color: "#21759B" },
  SQLite: { icon: SiSqlite, color: "#003B57" },
  "React Router": { icon: SiReactrouter, color: "#CA4245" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  Express: { icon: SiExpress, color: "#FFFFFF" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  "HTML/CSS": { icon: SiHtml5, color: "#E34F26" },
};

type Project = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  liveUrl: string;
  technologies: string[];
  features: string[];
  type: string;
  year: string;
  demoAccess?: { email: string; senha: string };
};

const projects: Project[] = [
  {
    title: "Innova Plano de Saúde",
    subtitle: "Migração WordPress para React & Rede de Atendimento",
    description:
      "Modernização completa da plataforma migrada de WordPress para React e banco de dados Supabase. Desenvolvimento da nova Rede de Atendimento com filtros avançados de busca e melhorias significativas de UX nos cards credenciados.",
    image: innovaSaude,
    liveUrl: "https://www.innovaoperadora.com.br/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "WordPress"],
    features: [
      "Migração e modernização de WordPress para React",
      "Banco de dados relacional e integração com Supabase",
      "Rede de atendimento com busca e filtros dinâmicos",
      "Melhorias na experiência do usuário (UX) e nos cards",
      "Otimização de performance e velocidade de carregamento",
      "Cotação online e portais integrados",
    ],
    type: "Emprego",
    year: "2026",
  },
  {
    title: "Nativa Fácil",
    subtitle: "Portal do Cliente & Dashboard Administrativo",
    description:
      "Resgate e reconstrução completa da plataforma com React, TypeScript, Tailwind e Supabase. Painel administrativo em tempo real para controle de clientes, faturamento, recebimento, emissão de boletos e carteirinhas digitais.",
    image: nativaFacil,
    liveUrl: "https://portal.nativafacil.com.br/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Vite"],
    features: [
      "Dashboard administrativo com métricas e faturamento em tempo real",
      "Autenticação e banco de dados relacional com Supabase",
      "Gráficos dinâmicos de inadimplência e evolução financeira",
      "Gestão de clientes, administradores e carteirinhas digitais",
      "Módulo financeiro com boletos e informes de rendimentos",
      "Interface moderna com tema escuro (Dark Mode) de alta performance",
    ],
    type: "Emprego",
    year: "2026",
  },
  {
    title: "LiveSchema Studio",
    subtitle: "Visualizador Reativo de Banco de Dados",
    description:
      "Ferramenta onde o SQL vira diagrama entidade-relacionamento em tempo real, a cada tecla. Criada para quem está aprendendo SQL entender na prática tabelas, chaves primárias e estrangeiras e inserção de dados. Roda inteira no navegador, sem login e sem servidor.",
    image: liveSchemaStudio,
    liveUrl: "https://liveschemastudio.vercel.app/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "SQLite"],
    features: [
      "Diagrama ER montado ao vivo a partir do CREATE TABLE",
      "Editor SQL com abas, realce e autocomplete (Monaco)",
      "Relacionamentos, PK, FK e triggers detectados automaticamente",
      "Execução das consultas em SQLite no navegador (WebAssembly)",
      "Canvas com zoom, arrastar e auto-layout sem sobreposição",
      "Exportar .sql, imprimir em PDF e link compartilhável",
    ],
    type: "Pessoal",
    year: "2026",
  },
  {
    title: "Gestão de TI",
    subtitle: "Help Desk com SLA, Inventário e Licenças",
    description:
      "Sistema de chamados internos de TI: abertura com anexos, fila com SLA por prioridade, atendimento com histórico, inventário de equipamentos, licenças e cofre de senhas. A versão em produção roda com Supabase; o link abre a demonstração, com dados fictícios no próprio navegador.",
    image: gestaoTi,
    liveUrl: "https://gestaoti-raj.vercel.app/",
    technologies: ["React", "TypeScript", "Vite", "React Router", "Supabase"],
    features: [
      "SLA automático por prioridade, de 4h a 3 dias, com alertas de vencimento",
      "Fila com triagem, responsável, notas internas e histórico de cada mudança",
      "Descrição do chamado organizada por IA, com revisão de quem abriu",
      "Painel de gestão com SLA, satisfação, custos de licenças e renovações",
      "Inventário de equipamentos, licenças e cofre de senhas com auditoria",
      "Quatro papéis: solicitante, técnico, gestão e administrador",
    ],
    type: "Pessoal",
    year: "2026",
  },
  {
    title: "MediRoom",
    subtitle: "Rastreabilidade de Salas e Equipamentos Hospitalares",
    description:
      "Controle de empréstimo de equipamentos médicos críticos e de salas cirúrgicas: check-out exige responsável e procedimento, e o recurso fica bloqueado até o check-in. Projeto em equipe do bootcamp 1000devs Fullstack, em que atuei como Scrum Master/PMO e no frontend.",
    image: mediRoom,
    liveUrl: "https://mediroom-two.vercel.app/",
    technologies: ["TypeScript", "Node.js", "Express", "PostgreSQL", "HTML/CSS"],
    features: [
      "Check-out e check-in com bloqueio contra retiradas simultâneas",
      "Transação com SELECT ... FOR UPDATE e índice único de reserva ativa",
      "Histórico de movimentações com responsável, procedimento e datas",
      "Login com hash scrypt e sessão por token, com perfis TI, enfermagem e médico",
      "Cadastro de salas e equipamentos com patrimônio único",
      "API REST em Express na Vercel e PostgreSQL no Supabase",
    ],
    type: "Acadêmico",
    year: "2026",
    demoAccess: { email: "ti@mediroom.com", senha: "12345678" },
  },
  {
    title: "CRM Operadora de Saúde",
    subtitle: "Gestão de Atendimento Médico e Financeiro",
    description:
      "Plataforma completa de CRM para operadoras de saúde centralizando atendimento médico, triagem de enfermagem integrada, controle financeiro, gestão de solicitações e alertas de consultas.",
    image: crmOperadoraSaude,
    liveUrl: "https://controle-crm-operadora-saude.vercel.app/",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    features: [
      "Centralização de solicitações e pagamentos",
      "Triagem de enfermagem integrada",
      "Visibilidade financeira e autorizações",
      "Alertas de consultas e vencimentos",
      "Dashboard com indicadores e métricas",
      "Design responsivo e interface moderna",
    ],
    type: "Freelancer",
    year: "2024",
  },
];

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projetos" className="py-20 px-6 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          className="space-y-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Briefcase className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Projetos</span>
            </motion.div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              Projetos em Destaque
            </motion.h2>
            <div className="h-1 w-20 bg-gradient-primary mx-auto rounded-full" />
            <motion.p
              className="text-muted-foreground max-w-2xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
            >
              Projetos desenvolvidos em empresas, como freelancer e por conta própria
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                className="glass-card card-rainbow rounded-xl overflow-hidden radar-pulse transition-all flex flex-col h-full"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.2 + 0.5 }}
                whileHover={{ y: -5 }}
              >
                {/* Project Image/Preview */}
                <div className="relative h-56 w-full overflow-hidden group flex-shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback to gradient if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      target.parentElement?.classList.add(
                        "bg-gradient-to-br",
                        "from-primary/30",
                        "to-secondary/30",
                      );
                    }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                  {/* Type Badge */}
                  <motion.div
                    className="absolute top-3 right-3 px-2.5 py-1 bg-accent/20 backdrop-blur-sm rounded-full text-[10px] font-medium text-accent border border-accent/30"
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.8 }}
                  >
                    {project.type} • {project.year}
                  </motion.div>
                </div>

                {/* Project Info */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Title */}
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold line-clamp-1">
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies with Icons */}
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-secondary mb-2">
                      Tecnologias
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech, tIdx) => {
                        const techIcon = techIcons[tech];
                        const IconComponent = techIcon?.icon;
                        return (
                          <motion.span
                            key={tIdx}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] font-medium"
                            whileHover={{ scale: 1.05 }}
                          >
                            {IconComponent && (
                              <IconComponent
                                className="h-3 w-3"
                                style={{ color: techIcon.color }}
                              />
                            )}
                            {tech}
                          </motion.span>
                        );
                      })}
                      {project.technologies.length > 5 && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/5 border border-primary/10 rounded-full text-[10px] font-medium text-muted-foreground">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6 flex-grow">
                    <h4 className="text-xs font-semibold text-secondary mb-2">
                      Principais Funcionalidades
                    </h4>
                    <div className="grid grid-cols-1 gap-1">
                      {project.features.slice(0, 4).map((feature, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2 text-[11px] text-muted-foreground"
                        >
                          <div className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span className="line-clamp-1">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Demo access */}
                  {project.demoAccess && (
                    <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 p-3">
                      <h4 className="text-xs font-semibold text-secondary mb-1.5">
                        Acesso de demonstração
                      </h4>
                      <p className="text-[11px] text-muted-foreground">
                        E-mail:{" "}
                        <span className="font-mono text-foreground">
                          {project.demoAccess.email}
                        </span>
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Senha:{" "}
                        <span className="font-mono text-foreground">
                          {project.demoAccess.senha}
                        </span>
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto pt-2">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button className="w-full gap-2 bg-gradient-primary hover:opacity-90 h-9 text-sm">
                        <ExternalLink className="h-3.5 w-3.5" />
                        Ver Projeto
                      </Button>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
