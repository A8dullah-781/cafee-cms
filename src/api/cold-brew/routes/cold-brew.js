'use strict';

/**
 * cold-brew router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::cold-brew.cold-brew');
