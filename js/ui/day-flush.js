// =====================================================================================
//  IDOLVERSE48: Select Bloom! — faster days (must stay the LAST script that wraps tick)
// -------------------------------------------------------------------------------------
//  fan3.js collects the fan updates of one day and runs the full pass over every fan cohort once, but only for the systems
//  loaded before it. Everything added later (Bloom Social posts and lives, news, songs …) ran that pass again after each single
//  update, up to dozens of times a day. This outer layer collects those too: one pass after the main day, one after the rest.
// =====================================================================================
{const f=tick;tick=function(){const o=FD_DEFER;FD_DEFER=1;try{return f.apply(this,arguments)}finally{FD_DEFER=o;if(!o)try{fdFlush()}catch(e){console.error('day',e)}}}}
