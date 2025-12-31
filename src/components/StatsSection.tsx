const stats = [
  { number: '3+', label: 'Projects Completed' },
  { number: '1+', label: 'Years Experience' },
  { number: '5+', label: 'Technologies' },
  { number: '100%', label: 'Client Satisfaction' },
];

const StatsSection = () => {
  return (
    <section className="py-16 border-y border-border bg-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className="stat-card animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="stat-number">{stat.number}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;