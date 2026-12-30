// One word for each letter of the wheel (A to X) in each element. These were fixed in version 1.0.0, before any 1.x roll.
// The words are the studio's own choosing (Imagined), and they mean nothing about whoever bears them.
const t = (s) => s.split(' ')
export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWX'
export const WORDS = {
  fire: t('Amber Blaze Cinder Dawn Ember Flint Glow Hearth Ingle Jasper Kindle Lantern Match Noon Oven Pitch Quick Rush Spark Torch Umber Vigil Wick Xanth'),
  earth: t('Acorn Bramble Clover Dale Elder Fern Grove Hazel Ivy Juniper Knoll Loam Moss Nettle Oak Pebble Quarry Root Stone Thorn Umbel Vine Willow Xyst'),
  air: t('Aerie Breeze Cloud Drift Eddy Feather Gale Heron Ibis Jay Kite Lark Martin Nimbus Osprey Plume Quill Rook Swift Tern Updraft Vane Wing Xebec'),
  chaos: t('Antic Bauble Caper Dapple Elf Fiddle Glimmer Hob Imp Jumble Knack Loop Muddle Nimble Odd Puzzle Quirk Riddle Scramble Tangle Uproar Vagary Whim Xylo'),
  ether: t('Aura Bell Chime Dream Echo Fable Gleam Halo Idyll Jewel Knell Lull Moon Night Orb Psalm Quiet Reverie Star Tone Umbra Veil Whisper Xenia'),
  water: t('Anchor Brook Current Dew Ebb Ford Gully Harbour Inlet Jetty Kelp Lagoon Marsh Narrows Oar Pool Quay Rill Spring Tide Undertow Vessel Well Xiphias'),
}
