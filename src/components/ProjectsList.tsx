import { useState } from 'react';
import { IoEyeOutline } from 'react-icons/io5';
import { CATEGORIES, type Category, getCategoryLabel } from '../constants';
import { PROJECTS } from '../data/projects';
import { useLanguage } from '../i18n';
import type { Project } from '../types.d';
import { ProjectModal } from './ProjectModal';

/** Lista filtrada de proyectos y su modal de detalle. */
export function ProjectsList({ category }: { category: Category }) {
    const { lang } = useLanguage();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isClosing, setIsClosing] = useState(false);

    const filteredProjects =
        category === CATEGORIES.ALL
            ? PROJECTS
            : PROJECTS.filter((project) => project.categories.includes(category));

    const handleOpenModal = (project: Project) => {
        setSelectedProject(project);
        setIsClosing(false);
        document.body.style.overflow = 'hidden';
    };

    const handleCloseModal = () => {
        setIsClosing(true);
        setTimeout(() => {
            setSelectedProject(null);
            setIsClosing(false);
            document.body.style.overflow = '';
        }, 500);
    };

    return (
        <>
            <ul className="project-list">
                {filteredProjects.map((project) => (
                    // Los slugs de todas las categorías se exponen para los filtros y las pruebas E2E.
                    <li
                        className="project-item active"
                        data-filter-item
                        data-categories={project.categories.join(' ')}
                        key={project.title}
                    >
                        <div
                            className="project-link"
                            onClick={() => handleOpenModal(project)}
                            onKeyUp={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                        >
                            <figure className="project-img">
                                <div className="project-item-icon-box">
                                    <IoEyeOutline />
                                </div>
                                <img
                                    src={project.img}
                                    alt={
                                        lang === 'en' ? (project.altEn ?? project.alt) : project.alt
                                    }
                                    loading="lazy"
                                />
                            </figure>
                            <h3 className="project-title">
                                {lang === 'en' ? (project.titleEn ?? project.title) : project.title}
                            </h3>
                            <p className="project-category">
                                {getCategoryLabel(project.categories[0], lang)}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>

            <ProjectModal
                project={selectedProject}
                isClosing={isClosing}
                handleCloseModal={handleCloseModal}
            />
        </>
    );
}
