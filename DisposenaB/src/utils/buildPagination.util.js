/**
 * Construye los meta y links para paginación estándar.
 * @param {Object} options
 * @param {number} options.total - total de items
 * @param {number} options.page - página actual (1-based)
 * @param {number} options.limit - límite por página
 * @param {string} options.baseUrl - base URL (sin query string)
 * @param {string} [options.queryWithoutPage] - query string (sin page)
 * @returns {{meta: Object, links: Object}}
 */
export function buildPagination({ total = 0, page = 1, limit = 10, baseUrl = '', queryWithoutPage = '' } = {}) {
    const totalPages = Math.max(1, Math.ceil(total / (limit || 1)));
    const currentPage = Math.min(Math.max(1, parseInt(page) || 1), totalPages);

    const qs = (p) => {
        const q = [];
        if (queryWithoutPage && queryWithoutPage.length) q.push(queryWithoutPage);
        q.push(`page=${p}`);
        return q.join('&');
    };

    const makeLink = (p) => `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}${qs(p)}`;

    const meta = {
        total: parseInt(total, 10) || 0,
        page: currentPage,
        limit: parseInt(limit, 10) || 10,
        totalPages
    };

    const links = {
        self: makeLink(currentPage),
        first: makeLink(1),
        prev: currentPage > 1 ? makeLink(currentPage - 1) : null,
        next: currentPage < totalPages ? makeLink(currentPage + 1) : null,
        last: makeLink(totalPages)
    };

    return { meta, links };
}
