import React from 'react';
import { IoChevronDown } from 'react-icons/io5';
import { ProjectsList } from '../components/ProjectsList';
import { CATEGORIES, type Category, getCategoryLabel } from '../constants';
import { PROJECTS } from '../data/projects';
import { useLanguage } from '../i18n';

/** Conteo de proyectos por categoría; «Todos» cuenta proyectos únicos. */
const PROJECT_COUNTS = Object.fromEntries(
    Object.values(CATEGORIES).map((category) => [
        category,
        category === CATEGORIES.ALL
            ? PROJECTS.length
            : PROJECTS.filter((project) => project.categories.includes(category)).length,
    ])
) as Record<Category, number>;

/** Filtros de proyectos para escritorio y móvil. */
export function FilterProjects() {
    const { lang } = useLanguage();
    const [selectedCategory, setSelectedCategory] = React.useState<Category>(CATEGORIES.ALL);
    const [showFilters, setShowFilters] = React.useState(false);

    const handleSelectionFilter = (category: Category) => {
        setSelectedCategory(category);
        setShowFilters(false);
    };

    const handleOpenFilters = () => {
        setShowFilters((isOpen) => !isOpen);
    };

    return (
        <>
            <ul className="filter-list" data-testid="filter-list">
                {Object.values(CATEGORIES).map((cat) => (
                    <li className="filter-item" key={cat}>
                        <button
                            type="button"
                            className={selectedCategory === cat ? 'active' : ''}
                            onClick={() => setSelectedCategory(cat)}
                            data-filter-btn
                        >
                            <span>{getCategoryLabel(cat, lang)}</span>
                            <span className="filter-count" aria-hidden="true">
                                {PROJECT_COUNTS[cat]}
                            </span>
                        </button>
                    </li>
                ))}
            </ul>

            <div className="filter-select-box">
                <button
                    type="button"
                    className={`filter-select ${showFilters ? 'active' : ''}`}
                    data-select
                    aria-expanded={showFilters}
                    onClick={handleOpenFilters}
                >
                    <div className="select-value" data-selecct-value>
                        {getCategoryLabel(selectedCategory, lang)}
                        <span className="filter-count">({PROJECT_COUNTS[selectedCategory]})</span>
                    </div>
                    <div className="select-icon">
                        <IoChevronDown />
                    </div>
                </button>
                {showFilters && (
                    <ul className="select-list">
                        {Object.values(CATEGORIES).map((cat) => (
                            <li className="select-item" key={cat}>
                                <button
                                    data-select-item
                                    type="button"
                                    className={selectedCategory === cat ? 'active' : ''}
                                    onClick={() => handleSelectionFilter(cat)}
                                >
                                    <span>{getCategoryLabel(cat, lang)}</span>
                                    <span className="filter-count" aria-hidden="true">
                                        {PROJECT_COUNTS[cat]}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <ProjectsList category={selectedCategory} />
        </>
    );
}
