
(function(){
  'use strict';
  const def=window.ZERO_CASE_WEAPON_REGISTRY?.get?.('remington870');
  if(!def)throw new Error('ZERO_CASE_WEAPON_REGISTRY must load before remington-870-data.js');
  // Legacy read-only data name retained for modules outside the runtime registry.
  window.ZERO_CASE_REMINGTON_870_DATA=def;
})();
