const fs=require('fs'),assert=require('assert');
const world=fs.readFileSync('WORLD_DESIGN.md','utf8');
const state=fs.readFileSync('WORLD_STATE_CONTRACT.md','utf8');
for(const name of ['旅館','廢棄學校','街區','消防局','購物中心','警察局','醫院','火力發電廠','港口','武器店','農場','滅菌部隊營地','滅菌部隊基地','最終地下研究所']) assert(world.includes(name),`WORLD_DESIGN missing ${name}`);
for(const flag of ['city_power_restored','fire_rescue_route_open','sterilization_camp_discovered','sterilization_base_access','final_lab_location_known']) assert(state.includes(flag),`WORLD_STATE_CONTRACT missing ${flag}`);
assert(world.includes('區域專屬資源')&&world.includes('跨區域')&&world.includes('男女主角'),'world pillars missing');
assert(state.includes('單一 owner')&&state.includes('不得'),'state ownership rules missing');
console.log('v5.3.266 world design docs contract OK');
