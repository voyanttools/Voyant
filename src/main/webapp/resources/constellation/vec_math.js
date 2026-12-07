
export function distance(source, target) {
    // This function returns the Euclidean distance between two arrays.
    return Math.sqrt(source.reduce((sum, current, index) => {
        const x = Math.pow(current - target[index], 2)
        return sum + x
    }, 0));
}

export function cosine_similarity(source, target) {
    let dot_product = 0, mag_source = 0, mag_target = 0;

    source.forEach((x, index) => {
        let y = target[index];
        dot_product += x * y
        mag_source += x * x
        mag_target += y * y
    });

    // Now join everything together
    const denominator = (Math.sqrt(mag_source) * Math.sqrt(mag_target))
    // Handle zero vectors as maximally distant.
    if (denominator === 0) {
        return 1;
    }

    const similarity = dot_product / (Math.sqrt(mag_source) * Math.sqrt(mag_target))

    // Similarity is a value between -1 and 1. Where 1 is the closest together.
    // To meaningfully use this in the graph we need to convert to cosine distance.
    return 1 - similarity
}

export function add(source, target) {
    if (source === null) {
        return target
    } else if (target === null) {
        return source
    }

    // Add two vectors together.
    return source.map((elem, index) => {
        return elem + target[index];
    })
}

export function subtract(source, target) {
    if (source === null) {
        return target
    } else if (target === null) {
        return source
    }

    // Subtracts the second vector from the first.
    return source.map((elem, index) => {
        return elem - target[index];
    })
}

export function* combinations(items) {
    // This function will return all pairs of values as an iterable.

    for (let row of items.entries()) {
        const index = row[0];
        const x = row[1];

        for (let y of items.slice(index + 1)) {
            yield [x, y]
        }
    }
}

export function get_from_array(term, nodes_data) {

    for (let row of nodes_data) {
        if (row.id === term) {
            return row;
        }
    }

    return false
}
