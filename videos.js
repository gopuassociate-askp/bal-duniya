// [YouTube ID, category, shape: v = vertical reel, h = wide]. Watch a video fully before adding it.
// Categories: song, toon, story, fun, gyan, dance
const LIMIT = 30; // videos per day
const VIDEOS = [
["sikpxhmgDj8","dance","h"],
["DzgwbVZr_VU","dance","h"],
["WzDL8oK2L24","dance","v"],
["aV43Wct1SMM","dance","v"],
["jiAZAmcrOMY","song","v"],
["7Bck9xRDKNc","song","v"],
["vO1jx__wO0k","song","v"],
["BzlC99fbsL8","song","v"],
["Y7r54JxSTGw","song","v"],
["3ukk-mqTzPA","toon","v"],
["aJcXT8C77Tg","toon","v"],
["zugw-vfLRKM","toon","v"],
["XLiveTDQ2I4","toon","v"],
["B017X0ZJIQ0","toon","v"],
["b4N_t5jON1Q","fun","v"],
["LmPUY_UsaT0","fun","v"],
["Yxqo371a_DA","fun","v"],
["VMn-R5n7Hpo","fun","v"],
["1-oDdMomjsQ","gyan","v"],
["CYz-3qtzA80","gyan","v"],
["A83YAx5OnI8","gyan","v"],
["xPLYYnQieKk","gyan","h"],
// reels
["B6oc2kjP9JM","song","v"],["v69tj73COug","song","v"],["wFKSwUx-9hY","song","v"],["_ck5FaAzO6c","fun","v"],
["xyyN3HfhBU4","fun","v"],["LQr0FzlkFwQ","toon","v"],["ySr1n5lCzyg","fun","v"],["2_ScNXZLSQc","toon","v"],["GR5AgfNbMPY","song","v"],
["usMBCYV_e4s","song","v"],["vO1iLrabrug","song","v"],["OklDcndqsic","song","v"],["2AZt-J_ddzk","song","v"],
["O1GzSVEjGZs","story","v"],["nXTffzbA4AM","story","v"],["3tcnIKneePE","story","v"],["On0tm5utSKI","story","v"],
["lDlNrHj_8p0","song","v"],["a_MZgaAJhHY","story","v"],
["7E90tqv44IU","toon","v"],["7AZdHin5cLQ","toon","v"],["2RIZ3bZx6RY","toon","v"],
["S19HZ6D7O9g","fun","v"],["AGAGt8UcVmc","fun","v"],["m0jeS9V_uGg","fun","v"],
["7Hj2ED90XKM","song","v"],["rws7WYIz3s8","song","v"],["oHvG5l3UPUQ","song","v"],["rlX2_zv7vN0","song","v"],["UE7wVeHKb9s","gyan","v"],["xefGV_icnPM","gyan","v"],["Q7HcpBAsnow","gyan","v"],
["egDmo2Bh-PI","story","v"],["8zS-aNDfREc","toon","v"],["8Yt5w_sPaG0","toon","v"],

// wide videos
["xdvByJLQLXY","story","h"],["NmT5smFesp0","story","h"],
["w36yxLgwUOc","gyan","h"],["ZeJ9rcP4g8w","gyan","h"],["5bUCV-xdQTo","gyan","h"],["F4Ky48l3I5w","gyan","h"],
["tVw3NHmWcTs","song","h"],["bnTSm6KAYwQ","song","h"],["aFrEBUvBQjk","song","h"],["ENJkasxK-MI","song","h"],
["cmcUUwfTSx0","song","h"],["kpO1IEBUuB0","song","h"],["qSsF92qMvQg","song","h"],["2LiI7c483wU","song","h"],
["K-F71znaHzw","toon","h"],["Goz8B4SSOBY","toon","h"],["ghqeLgmizGo","toon","h"],["0Rm6QbpNbaA","toon","h"]
];
