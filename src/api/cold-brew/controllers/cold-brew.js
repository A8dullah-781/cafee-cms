'use strict';

/**
 * cold-brew controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::cold-brew.cold-brew');
