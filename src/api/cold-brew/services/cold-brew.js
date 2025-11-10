'use strict';

/**
 * cold-brew service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::cold-brew.cold-brew');
