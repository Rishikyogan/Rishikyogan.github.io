const stats = [
  { number: '3+', label: 'Projects Completed' },
  { number: '8+', label: 'Technologies Learned' },
  { number: '1', label: 'Internship Experience' },
  { number: '∞', label: 'Passion to Learn' },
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
