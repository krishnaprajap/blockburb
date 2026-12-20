// fallback for frames without a shot yet (removed when every shot exists)
SH.push([0, END, () => { set(0, -30, 100); frame0(); path(f, f + 1, [0, 2.5, 26], [0, 6, 20], [0, 5, 7], [0, 5, 7], 50); }]);
