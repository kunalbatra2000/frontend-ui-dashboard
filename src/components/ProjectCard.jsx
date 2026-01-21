export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="h-44 w-full object-cover"
      />

      <div className="p-4">
        <p className="text-sm text-gray-400">{project.subtitle}</p>
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-gray-500 mt-2">
          {project.description}
        </p>

        <button
          onClick={() => alert(project.title)}
          className="mt-4 text-sm text-teal-500 font-semibold"
        >
          VIEW PROJECT →
        </button>
      </div>
    </div>
  );
}
