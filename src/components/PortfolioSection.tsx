import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

import ecommerceImg from "@/assets/britishairways.png";
import artAssetImg from "@/assets/stock.png";
import powerbiImg from "@/assets/blinkit.png";

const projects = [
{
img: ecommerceImg,
title: "Airline Review Analysis",
desc: "A web scraping and data analysis project that collects airline reviews from Skytrax, cleans the data, and presents insights through visualizations.",
tools: ["Python", "BeautifulSoup", "Pandas", "PowerPoint"],
link: "https://github.com/HellencarenDereck01/Sentiment-Analysis-BA",
},
{
  img: artAssetImg,
  title: "Stock Market Analysis (Google vs Amazon)",
  desc: "A comparative analysis of Google and Amazon stock prices using time series techniques and technical indicators.",
  tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
  link: "https://github.com/HellencarenDereck01/Stock-analysis-comparison-between-Amazon-and-Google"
},
{
img: powerbiImg,
title: "Blinkit Power BI Dashboard",
desc: "A dynamic Power BI dashboard analyzing Blinkit data and visualizing insights through interactive charts.",
tools: ["Power BI", "Data Analysis", "SQL"],
link: "https://github.com/HellencarenDereck01/blinkit-sales-dashboard-powerbi",
},
];

const PortfolioSection = () => (

  <section id="portfolio" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-primary font-semibold text-sm uppercase tracking-wider">
          Projects
        </span>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mt-2">
          Featured Projects
        </h2>
      </motion.div>


  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {projects.map((p, i) => {
      const Wrapper = p.link ? "a" : "div";
      const wrapperProps = p.link
        ? { href: p.link, target: "_blank", rel: "noopener noreferrer" }
        : {};

      return (
        <motion.div
          key={p.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="bg-card rounded-2xl overflow-hidden card-hover border border-border group"
        >
          <Wrapper {...wrapperProps} className={p.link ? "block" : ""}>
            <div className="relative overflow-hidden h-52">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                <ExternalLink
                  className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                  size={28}
                />
              </div>
            </div>

            <div className="p-5">
              <h3 className="font-heading font-bold text-foreground mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {p.tools.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Wrapper>
        </motion.div>
      );
    })}
  </div>
</div>

  </section>
);

export default PortfolioSection;
