import { useEffect, useRef } from 'react';

export const useFilterSync = (showFilter, setShowFilter, showSortMenu, setShowSortMenu) => {
    const filterRefs = useRef([]);
    const sortMenuRef = useRef(null);

    // Обработчик клика вне фильтров
    useEffect(() => {
        const handleClickOutside = (event) => {
            const isCheckboxClick = event.target.matches('input[type="checkbox"], label');

            if (
                showFilter &&
                !isCheckboxClick &&
                !filterRefs.current.some((ref) => ref.current && ref.current.contains(event.target))
            ) {
                setShowFilter(null);
            }

            if (
                showSortMenu &&
                sortMenuRef.current &&
                !sortMenuRef.current.contains(event.target)
            ) {
                setShowSortMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showFilter, showSortMenu, setShowFilter, setShowSortMenu]);

    return {
        filterRefs,
        sortMenuRef,
    };
};
