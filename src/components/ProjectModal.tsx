import { createPortal } from 'react-dom';
import { IoClose, IoGlobeOutline, IoLogoGithub } from 'react-icons/io5';
import { getCategoryLabel } from '../constants';
import { useLanguage } from '../i18n';
import type { Project } from '../types.d';
import { formatLongDate } from '../utils/date';
import ZoomInUp from './animation/BackInDown';
import ZoomOutDown from './animation/BackOutDown';

interface ProjectModalProps {
    project: Project | null;
    isClosing: boolean;
    handleCloseModal: () => void;
}

interface ProjectModalContentProps {
    project: Project;
    handleCloseModal: () => void;
}

/** Contenido detallado de un proyecto dentro del modal. */
function ProjectModalContent({ project, handleCloseModal }: ProjectModalContentProps) {
    const { lang } = useLanguage();
    const title = lang === 'en' ? (project.titleEn ?? project.title) : project.title;
    const description =
        lang === 'en' ? (project.descriptionEn ?? project.description) : project.description;
    const state = lang === 'en' ? (project.stateEn ?? project.state) : project.state;
    const hasLinks = Boolean(project.githubUrl || project.projectUrl);

    // La propagación se detiene para que los clics y las teclas dentro del
    // contenido no lleguen al fondo de la modal y la cierren.
    return (
        <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            onKeyUp={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
        >
            <span className="project-modal-topline" aria-hidden="true" />
            <span className="project-modal-glow" aria-hidden="true" />
            <span className="project-modal-corner project-modal-corner-tl" aria-hidden="true" />
            <span className="project-modal-corner project-modal-corner-br" aria-hidden="true" />

            <button
                type="button"
                className="project-modal-close"
                onClick={handleCloseModal}
                aria-label={lang === 'en' ? 'Close' : 'Cerrar'}
            >
                <IoClose size={20} />
            </button>

            <div className="project-modal-content">
                <h3 className="project-modal-title">{title}</h3>

                <ul
                    className="project-modal-categories"
                    aria-label={lang === 'en' ? 'Categories' : 'Categorías'}
                >
                    {project.categories.map((category) => (
                        <li className="project-modal-category" key={category}>
                            {getCategoryLabel(category, lang)}
                        </li>
                    ))}
                </ul>

                <p className="project-modal-text">{description}</p>

                <div className="project-stack">
                    <h4 className="project-stack-title">
                        {lang === 'en' ? 'Tech stack' : 'Stack tecnológico'}
                    </h4>
                    <ul
                        className="project-stack-list"
                        aria-label={lang === 'en' ? 'Tech stack' : 'Stack tecnológico'}
                    >
                        {project.stack.map((technology, index) => (
                            <li
                                className="project-stack-badge"
                                key={technology}
                                style={{ animationDelay: `${90 + index * 38}ms` }}
                            >
                                {technology}
                            </li>
                        ))}
                    </ul>
                </div>

                <dl className="project-modal-meta">
                    <div className="project-modal-meta-item">
                        <dt className="project-modal-meta-label">
                            {lang === 'en' ? 'Status' : 'Estado'}
                        </dt>
                        <dd className="project-modal-meta-value">{state}</dd>
                    </div>
                    <div className="project-modal-meta-item">
                        <dt className="project-modal-meta-label">
                            {lang === 'en' ? 'Last update' : 'Última actualización'}
                        </dt>
                        <dd className="project-modal-meta-value">
                            {formatLongDate(project.last_update, lang)}
                        </dd>
                    </div>
                </dl>

                {hasLinks && (
                    <div className="project-modal-links">
                        {project.githubUrl && (
                            <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-modal-link"
                            >
                                <IoLogoGithub size={20} /> GitHub
                            </a>
                        )}
                        {project.projectUrl && (
                            <a
                                href={project.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-modal-link"
                            >
                                <IoGlobeOutline size={20} />{' '}
                                {lang === 'en' ? 'Live demo' : 'Demo en vivo'}
                            </a>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

/** Modal de detalle de proyecto con animaciones de apertura y cierre. */
export function ProjectModal({ project, isClosing, handleCloseModal }: ProjectModalProps) {
    if (!project) return null;

    // El portal saca la modal del contexto de apilamiento de `article` para que
    // quede por encima del navbar, que también usa z-index. Solo un clic directo
    // sobre el fondo cierra la modal; el contenido detiene la propagación.
    return createPortal(
        <div
            className="metric-modal-overlay"
            onClick={(e) => {
                if (e.target === e.currentTarget) handleCloseModal();
            }}
            onKeyUp={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
        >
            {isClosing ? (
                <ZoomOutDown>
                    <ProjectModalContent project={project} handleCloseModal={handleCloseModal} />
                </ZoomOutDown>
            ) : (
                <ZoomInUp>
                    <ProjectModalContent project={project} handleCloseModal={handleCloseModal} />
                </ZoomInUp>
            )}
        </div>,
        document.body
    );
}
