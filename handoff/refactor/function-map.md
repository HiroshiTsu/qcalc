# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,762、ページの関数の一番上の関数 1,520、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21666 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 29113 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28239 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23039 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21410 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4825 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26112 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24456 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15266 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32484 | 202 | settings | 0520-settings.js |
| liquidPaint | 20496 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23676 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8254 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30778 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19490 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12509 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17829 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15489 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18586 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20288 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29813 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27844 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24737 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30536 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16052 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15013 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14769 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13145 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19962 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4263 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10513 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1306 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2296 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26342 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1205 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9985 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1313 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1802 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2037 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24911 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7422 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2261 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25017 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 28117 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1310 | 45 | 2 | keepLine, releaseKept |
| histSel | 1286 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1315 | 7 | 2 | liveCell, liveCellOff |
| page | 1597 | 7 | 2 | setPage, settingsChanged |
| sugData | 11398 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34390 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1286 | 4 | 2 | closeNews, showNews |
| fromBand | 1316 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4802 | 3 | 2 | commit, commitWork |
| skinTip | 34455 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1286 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1315 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1386 | 2 | 2 | autoFold, foldKeys |
| stopping | 4802 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 631 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1286 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1314 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4802 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10844 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11398 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11398 | 1 | 2 | keepLine, updateSuggest |
| histImport | 33266 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 671 | 45 | 1 | applyNumFmt |
| commaMode | 671 | 36 | 1 | applyNumFmt |
| engineReady | 2859 | 11 | 1 | startEngine |
| ansNos | 1221 | 8 | 1 | setAnsNos |
| PRO | 822 | 6 | 1 | proChanged |
| keysFolded | 1846 | 6 | 1 | foldKeys |
| dualKeys | 1802 | 5 | 1 | applyDualKeys |
| histTouching | 1329 | 4 | 1 | histTouchEnd |
| rpnKeys | 1755 | 4 | 1 | buildKeypad |
| digitsSeen | 25574 | 4 | 1 | digitsMark |
| histReveal | 1319 | 3 | 1 | revealHistLine |
| pinch | 1446 | 3 | 1 | bindPinch |
| olderJob | 7422 | 3 | 1 | renderHistory |
| engineName | 32785 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1288 | 2 | 1 | memOp |
| liveRes | 1314 | 2 | 1 | showPreview |
| progEl | 1974 | 2 | 1 | progBand |
| previewTimer | 2859 | 2 | 1 | exprChanged |
| busyTimer | 4802 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 632 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 653 | 4 | — | 0050-number-format.js |
| localeFormat | 660 | 11 | — | 0050-number-format.js |
| groupLike | 678 | 14 | — | 0050-number-format.js |
| applyNumFmt | 693 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 712 | 13 | — | 0050-number-format.js |
| isDigit | 725 | 1 | — | 0050-number-format.js |
| ungroupDots | 731 | 4 | — | 0050-number-format.js |
| toInternal | 735 | 10 | — | 0050-number-format.js |
| toDisplay | 746 | 8 | — | 0050-number-format.js |
| mathSource | 757 | 13 | — | 0050-number-format.js |
| commaMath | 771 | 17 | — | 0050-number-format.js |
| decSign | 789 | 1 | — | 0050-number-format.js |
| formatProblem | 791 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 823 | 8 | — | 0060-pro.js |
| proOffered | 831 | 1 | — | 0060-pro.js |
| hasPro | 832 | 1 | — | 0060-pro.js |
| proGate | 903 | 6 | — | 0060-pro.js |
| maxPrecision | 909 | 1 | — | 0060-pro.js |
| try3dLeft | 919 | 4 | — | 0060-pro.js |
| can3d | 923 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 925 | 1 | — | 0060-pro.js |
| may3d | 927 | 1 | — | 0060-pro.js |
| open3dOk | 929 | 6 | — | 0060-pro.js |
| startTry3d | 935 | 6 | — | 0060-pro.js |
| endTry3d | 942 | 7 | — | 0060-pro.js |
| showTry3d | 949 | 1 | — | 0060-pro.js |
| trycadLeft | 954 | 1 | — | 0060-pro.js |
| trycadMark | 958 | 1 | — | 0060-pro.js |
| trycadWasOn | 959 | 1 | — | 0060-pro.js |
| cadOk | 960 | 12 | — | 0060-pro.js |
| endTrycad | 972 | 6 | — | 0060-pro.js |
| left3d | 980 | 6 | — | 0060-pro.js |
| reviewApi | 1010 | 4 | — | 0060-pro.js |
| reviewRec | 1014 | 1 | — | 0060-pro.js |
| installTime | 1022 | 6 | — | 0060-pro.js |
| reviewWhy | 1029 | 17 | — | 0060-pro.js |
| reviewMoment | 1047 | 6 | — | 0060-pro.js |
| askReview | 1053 | 6 | — | 0060-pro.js |
| reviewNote | 1059 | 1 | — | 0060-pro.js |
| noteUse | 1065 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1070 | 8 | — | 0060-pro.js |
| reviewDone | 1079 | 7 | — | 0060-pro.js |
| decimalsOnly | 1093 | 1 | — | 0060-pro.js |
| optsFor | 1094 | 4 | — | 0060-pro.js |
| addNotes | 1101 | 4 | — | 0060-pro.js |
| exactBeside | 1108 | 4 | — | 0060-pro.js |
| plainerForms | 1112 | 16 | — | 0060-pro.js |
| engineOpts | 1128 | 7 | — | 0060-pro.js |
| timeLimit | 1138 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1158 | 14 | — | 0070-history.js |
| histLineCheck | 1193 | 1 | — | 0070-history.js |
| numberLines | 1206 | 6 | histNo | 0070-history.js |
| ansSkip | 1220 | 1 | — | 0070-history.js |
| setAnsNos | 1229 | 4 | ansNos | 0070-history.js |
| ansOf | 1235 | 13 | — | 0070-history.js |
| ansFollowHistory | 1250 | 12 | — | 0070-history.js |
| ansNowIndex | 1263 | 6 | — | 0070-history.js |
| saveHistoryNow | 1276 | 1 | — | 0070-history.js |
| trimHistory | 1279 | 6 | — | 0070-history.js |
| clip | 1291 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1340 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1346 | 1 | — | 0080-elements-1.js |
| histUser | 1347 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1348 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1374 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1389 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1400 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1422 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1428 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1447 | 1 | — | 0080-elements-1.js |
| pinchApply | 1450 | 9 | — | 0080-elements-1.js |
| freezeLong | 1463 | 9 | — | 0080-elements-1.js |
| thawLong | 1472 | 1 | — | 0080-elements-1.js |
| bindPinch | 1473 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1583 | 1 | — | 0080-elements-1.js |
| makeKey | 1622 | 44 | — | 0080-elements-1.js |
| bindPress | 1669 | 26 | — | 0080-elements-1.js |
| openVarPop | 1698 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1712 | 1 | — | 0080-elements-1.js |
| symPage | 1716 | 22 | — | 0080-elements-1.js |
| symFields | 1739 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1756 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1804 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1827 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1828 | 12 | — | 0080-elements-1.js |
| foldKeys | 1847 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1863 | 35 | — | 0080-elements-1.js |
| setPage | 1898 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1911 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1924 | 9 | — | 0080-elements-1.js |
| progOn | 1944 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1945 | 4 | — | 0080-elements-1.js |
| progType | 1950 | 7 | — | 0080-elements-1.js |
| progInt | 1958 | 5 | — | 0080-elements-1.js |
| progParts | 1963 | 11 | — | 0080-elements-1.js |
| progBand | 1975 | 10 | progEl | 0080-elements-1.js |
| progSave | 1985 | 1 | — | 0080-elements-1.js |
| rpnClean | 2001 | 9 | — | 0080-elements-1.js |
| rpnItem | 2011 | 8 | — | 0080-elements-1.js |
| rpnLine | 2020 | 1 | — | 0080-elements-1.js |
| rpnFill | 2022 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2029 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2036 | 1 | — | 0080-elements-1.js |
| rpnSave | 2038 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2039 | 1 | — | 0080-elements-1.js |
| rpnKey | 2043 | 7 | — | 0080-elements-1.js |
| rpnArg | 2053 | 14 | — | 0080-elements-1.js |
| rpnWork | 2070 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2080 | 1 | — | 0080-elements-1.js |
| rpnTake | 2081 | 15 | — | 0080-elements-1.js |
| rpnOp | 2096 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2121 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2132 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2143 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2149 | 7 | — | 0080-elements-1.js |
| rpnShown | 2160 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2173 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2204 | 6 | — | 0080-elements-1.js |
| progRefresh | 2211 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2216 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2262 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2267 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2285 | 8 | — | 0080-elements-1.js |
| tgt | 2297 | 1 | — | 0080-elements-1.js |
| targetChanged | 2298 | 1 | — | 0080-elements-1.js |
| boxSelected | 2300 | 1 | — | 0080-elements-1.js |
| insert | 2301 | 32 | — | 0080-elements-1.js |
| naturalKey | 2338 | 17 | — | 0080-elements-1.js |
| naturalMove | 2357 | 11 | — | 0080-elements-1.js |
| mlOn | 2375 | 1 | — | 0080-elements-1.js |
| mlLoad | 2376 | 10 | — | 0080-elements-1.js |
| mlSetup | 2387 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2416 | 1 | — | 0080-elements-1.js |
| mlFromField | 2419 | 12 | — | 0080-elements-1.js |
| mlChanged | 2432 | 12 | — | 0080-elements-1.js |
| mlTidy | 2447 | 5 | — | 0080-elements-1.js |
| mlWords | 2453 | 5 | — | 0080-elements-1.js |
| mlTeX | 2463 | 15 | — | 0080-elements-1.js |
| mlInsert | 2479 | 11 | — | 0080-elements-1.js |
| mlAction | 2491 | 9 | — | 0080-elements-1.js |
| action | 2500 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2587 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2705 | 14 | — | 0080-elements-1.js |
| autosize | 2719 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2741 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2748 | 15 | — | 0080-elements-1.js |
| revealX | 2763 | 15 | — | 0080-elements-1.js |
| focusExpr | 2778 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 2796 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 2828 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2844 | 5 | — | 0090-elements-2.js |
| normalizeField | 2849 | 7 | — | 0090-elements-2.js |
| noteField | 2866 | 9 | — | 0090-elements-2.js |
| stepField | 2875 | 13 | — | 0090-elements-2.js |
| syncTyping | 2890 | 1 | — | 0090-elements-2.js |
| exprChanged | 2891 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2912 | 1 | — | 0090-elements-2.js |
| updateMathView | 2916 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2946 | 8 | — | 0090-elements-2.js |
| mathMarks | 2957 | 9 | — | 0090-elements-2.js |
| naturalSource | 2969 | 8 | — | 0090-elements-2.js |
| revealAt | 2977 | 10 | — | 0090-elements-2.js |
| revealIn | 2988 | 5 | — | 0090-elements-2.js |
| inputNotes | 3022 | 72 | — | 0090-elements-2.js |
| withNotes | 3095 | 10 | — | 0090-elements-2.js |
| previewFor | 3107 | 26 | — | 0090-elements-2.js |
| runPreview | 3133 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3171 | 16 | — | 0090-elements-2.js |
| shownText | 3188 | 6 | — | 0090-elements-2.js |
| displayResult | 3194 | 6 | — | 0090-elements-2.js |
| copyResultText | 3202 | 5 | — | 0090-elements-2.js |
| latexOf | 3210 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3244 | 20 | — | 0090-elements-2.js |
| ungroupText | 3266 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3272 | 4 | — | 0090-elements-2.js |
| resultText | 3276 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3287 | 40 | — | 0090-elements-2.js |
| supText | 3340 | 1 | — | 0090-elements-2.js |
| topApprox | 3342 | 13 | — | 0090-elements-2.js |
| resultLines | 3356 | 7 | — | 0090-elements-2.js |
| hasUnits | 3364 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3369 | 7 | — | 0090-elements-2.js |
| numberNodes | 3379 | 41 | — | 0090-elements-2.js |
| plainInto | 3421 | 13 | — | 0090-elements-2.js |
| groupText | 3440 | 14 | — | 0090-elements-2.js |
| mathWords | 3458 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3522 | 8 | — | 0090-elements-2.js |
| mjLoad | 3536 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3556 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3593 | 7 | — | 0090-elements-2.js |
| showResult | 3600 | 20 | — | 0090-elements-2.js |
| fitLines | 3622 | 27 | — | 0090-elements-2.js |
| mathResult | 3655 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3795 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3796 | 6 | — | 0090-elements-2.js |
| endsOpen | 3803 | 1 | — | 0090-elements-2.js |
| localMessage | 3804 | 13 | — | 0090-elements-2.js |
| sayable | 3825 | 1 | — | 0090-elements-2.js |
| POLE | 3826 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3827 | 1 | — | 0090-elements-2.js |
| typedCall | 3829 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3840 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3853 | 1 | — | 0100-giac-1.js |
| casKind | 3854 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3873 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3885 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3895 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3905 | 10 | — | 0100-giac-1.js |
| casHint | 3917 | 13 | — | 0100-giac-1.js |
| casLoad | 3933 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3937 | 9 | — | 0100-giac-1.js |
| casFailText | 3948 | 1 | — | 0100-giac-1.js |
| casPlain | 3955 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3956 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3961 | 6 | — | 0100-giac-1.js |
| casSame | 3968 | 5 | — | 0100-giac-1.js |
| casNum | 3989 | 6 | — | 0100-giac-1.js |
| casClose | 3997 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4002 | 1 | — | 0100-giac-1.js |
| listOf | 4003 | 1 | — | 0100-giac-1.js |
| casCheck | 4004 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4112 | 5 | — | 0100-giac-1.js |
| casDefinite | 4122 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4174 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4206 | 23 | — | 0100-giac-1.js |
| topSplit | 4230 | 9 | — | 0100-giac-1.js |
| casAngled | 4245 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4251 | 12 | — | 0100-giac-1.js |
| casTry | 4263 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4398 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4417 | 65 | — | 0100-giac-1.js |
| topArgs | 4483 | 10 | — | 0100-giac-1.js |
| engineForm | 4497 | 77 | — | 0100-giac-1.js |
| exactAgain | 4585 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4596 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4633 | 15 | — | 0100-giac-1.js |
| quantityName | 4648 | 1 | — | 0100-giac-1.js |
| dimText | 4650 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4662 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4667 | 25 | — | 0100-giac-1.js |
| showPreview | 4700 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4712 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4713 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4714 | 35 | — | 0100-giac-1.js |
| inchHint | 4752 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4763 | 1 | — | 0100-giac-1.js |
| symbolNote | 4764 | 18 | — | 0100-giac-1.js |
| inchNote | 4782 | 11 | — | 0100-giac-1.js |
| cutMessage | 4794 | 6 | — | 0100-giac-1.js |
| commit | 4813 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4825 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5073 | 1 | — | 0100-giac-1.js |
| keptStale | 5074 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5076 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5080 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5087 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5131 | 19 | — | 0100-giac-1.js |
| releaseKept | 5152 | 31 | kept | 0100-giac-1.js |
| keptCut | 5188 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5236 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5260 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5270 | 16 | — | 0100-giac-1.js |
| definitionMade | 5286 | 27 | — | 0100-giac-1.js |
| setInput | 5314 | 8 | — | 0100-giac-1.js |
| ansResolved | 5328 | 13 | — | 0110-giac-2.js |
| ansAgain | 5346 | 22 | ansLater | 0110-giac-2.js |
| announce | 5391 | 7 | — | 0110-giac-2.js |
| formBoxes | 5424 | 1 | — | 0110-giac-2.js |
| cfRow | 5426 | 1 | — | 0110-giac-2.js |
| cfCol | 5427 | 1 | — | 0110-giac-2.js |
| cfOp | 5428 | 1 | — | 0110-giac-2.js |
| cfBig | 5429 | 1 | — | 0110-giac-2.js |
| cfT | 5430 | 1 | — | 0110-giac-2.js |
| cfLbl | 5431 | 1 | — | 0110-giac-2.js |
| textWidth | 5531 | 1 | — | 0110-giac-2.js |
| cfTeX | 5533 | 1 | — | 0110-giac-2.js |
| renderTeX | 5534 | 4 | — | 0110-giac-2.js |
| scanBox | 5542 | 11 | — | 0110-giac-2.js |
| boxText | 5554 | 5 | — | 0110-giac-2.js |
| isName | 5559 | 1 | — | 0110-giac-2.js |
| asUnknown | 5562 | 5 | — | 0110-giac-2.js |
| formUnknown | 5570 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5572 | 9 | — | 0110-giac-2.js |
| formVar | 5582 | 5 | — | 0110-giac-2.js |
| formValue | 5587 | 10 | — | 0110-giac-2.js |
| eqNames | 5598 | 4 | — | 0110-giac-2.js |
| countEq | 5602 | 1 | — | 0110-giac-2.js |
| formProblems | 5604 | 36 | — | 0110-giac-2.js |
| formMissing | 5641 | 9 | — | 0110-giac-2.js |
| openForm | 5651 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5772 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5834 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5858 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5908 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5912 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5947 | 7 | — | 0110-giac-2.js |
| showCellPos | 5954 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5959 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5987 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5997 | 1 | — | 0110-giac-2.js |
| buildEquations | 5998 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6032 | 2 | — | 0110-giac-2.js |
| removeEquation | 6034 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6045 | 6 | — | 0110-giac-2.js |
| eqSide | 6052 | 5 | — | 0110-giac-2.js |
| solveExpr | 6057 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6071 | 4 | — | 0110-giac-2.js |
| closeForm | 6075 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6087 | 4 | — | 0110-giac-2.js |
| focusBox | 6094 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6103 | 11 | — | 0110-giac-2.js |
| formEnter | 6117 | 17 | — | 0110-giac-2.js |
| formChanged | 6134 | 63 | — | 0110-giac-2.js |
| revealResult | 6201 | 14 | — | 0110-giac-2.js |
| formInsert | 6216 | 17 | — | 0110-giac-2.js |
| formCalculate | 6233 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6258 | 8 | — | 0110-giac-2.js |
| formRestore | 6266 | 8 | — | 0110-giac-2.js |
| formRemember | 6275 | 19 | — | 0110-giac-2.js |
| keepDraft | 6297 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6302 | 5 | — | 0110-giac-2.js |
| formStep | 6308 | 14 | — | 0110-giac-2.js |
| formClear | 6322 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6333 | 23 | — | 0110-giac-2.js |
| matrixCells | 6357 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6367 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6380 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6397 | 6 | — | 0110-giac-2.js |
| pasteValue | 6405 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6413 | 10 | — | 0110-giac-2.js |
| pastedValues | 6424 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6435 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6490 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6498 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6524 | 27 | — | 0110-giac-2.js |
| parseBlock | 6551 | 17 | — | 0110-giac-2.js |
| formPaste | 6568 | 42 | — | 0110-giac-2.js |
| splitTop | 6612 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6623 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6666 | 8 | — | 0110-giac-2.js |
| hasX | 6680 | 1 | — | 0110-giac-2.js |
| hasVar | 6681 | 1 | — | 0110-giac-2.js |
| r6 | 6682 | 1 | — | 0110-giac-2.js |
| eqVars | 6683 | 4 | — | 0110-giac-2.js |
| formGraphable | 6687 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6707 | 11 | — | 0110-giac-2.js |
| around | 6718 | 1 | — | 0110-giac-2.js |
| pairText | 6719 | 1 | — | 0110-giac-2.js |
| formGraph | 6720 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6804 | 11 | — | 0120-giac-3.js |
| plotSystem | 6816 | 15 | — | 0120-giac-3.js |
| matrixRows | 6842 | 15 | — | 0120-giac-3.js |
| graphRoute | 6857 | 32 | — | 0120-giac-3.js |
| graphOf | 6889 | 23 | — | 0120-giac-3.js |
| graphLabel | 6913 | 2 | — | 0120-giac-3.js |
| plottable | 6920 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6929 | 1 | — | 0120-giac-3.js |
| beforeClose | 6931 | 4 | — | 0120-giac-3.js |
| selectBox | 6937 | 17 | — | 0120-giac-3.js |
| firstPart | 6956 | 5 | — | 0120-giac-3.js |
| lineRefs | 6968 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6969 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6991 | 16 | — | 0120-giac-3.js |
| insertText | 7010 | 7 | — | 0120-giac-3.js |
| wrapValue | 7017 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7031 | 7 | — | 0120-giac-3.js |
| roundHowText | 7039 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7045 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7070 | 4 | — | 0120-giac-3.js |
| halfUlp | 7075 | 5 | — | 0120-giac-3.js |
| applyUnc | 7082 | 9 | — | 0120-giac-3.js |
| settlePM | 7095 | 1 | — | 0120-giac-3.js |
| settleUnc | 7100 | 14 | — | 0120-giac-3.js |
| pmRight | 7132 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7133 | 1 | — | 0120-giac-3.js |
| lossKind | 7134 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7149 | 1 | — | 0120-giac-3.js |
| lossFound | 7152 | 17 | — | 0120-giac-3.js |
| settleLoss | 7171 | 31 | — | 0120-giac-3.js |
| lossPreview | 7204 | 6 | — | 0120-giac-3.js |
| decParts | 7211 | 6 | — | 0120-giac-3.js |
| sigDigits | 7218 | 1 | — | 0120-giac-3.js |
| roundSig | 7220 | 12 | — | 0120-giac-3.js |
| decAgree | 7233 | 7 | — | 0120-giac-3.js |
| curPrecision | 7241 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7245 | 1 | — | 0120-giac-3.js |
| ansBack | 7261 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7275 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7277 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7281 | 5 | — | 0120-giac-3.js |
| refApprox | 7287 | 10 | — | 0120-giac-3.js |
| refineRefs | 7301 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7332 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7344 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7350 | 4 | — | 0120-giac-3.js |
| insertResult | 7355 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7389 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7398 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7400 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7406 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7407 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7415 | 1 | — | 0120-giac-3.js |
| renderHistory | 7423 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7462 | 4 | — | 0120-giac-3.js |
| drawOlder | 7466 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7481 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7485 | 12 | — | 0120-giac-3.js |
| historyItem | 7498 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7552 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7578 | 16 | — | 0120-giac-3.js |
| oneItems | 7599 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7600 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7601 | 11 | — | 0120-giac-3.js |
| oneLines | 7612 | 14 | — | 0120-giac-3.js |
| edgeFade | 7628 | 6 | — | 0120-giac-3.js |
| fadeSel | 7638 | 1 | — | 0120-giac-3.js |
| fadesIn | 7639 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7652 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7661 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7687 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7738 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7739 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7747 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7779 | 89 | — | 0120-giac-3.js |
| functionOfX | 7871 | 8 | — | 0120-giac-3.js |
| outerParens | 7880 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7899 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7958 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7968 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7978 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7991 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7995 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8007 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8018 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8021 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8041 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8047 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8048 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8055 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8082 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8102 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8212 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8254 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8443 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8508 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8540 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8560 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9672 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9684 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9707 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9710 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9714 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9731 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9732 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9744 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9755 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9817 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9856 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9969 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10011 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10018 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10019 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10032 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10033 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10034 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10040 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10066 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10074 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10140 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10182 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10191 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10200 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10209 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10219 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10233 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10249 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10254 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10266 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10267 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10268 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10269 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10273 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10276 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10284 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10285 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10297 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10298 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10300 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10328 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10343 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10344 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10354 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10367 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10401 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10413 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10505 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10514 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10531 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10540 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10561 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10567 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10588 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10594 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10604 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10619 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10651 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10656 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10693 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10706 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10750 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10817 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10825 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10845 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10850 | 14 | — | 0160-examples.js |
| runStarter | 10864 | 6 | nextOpts | 0160-examples.js |
| useExample | 11012 | 5 | — | 0160-examples.js |
| openExamples | 11017 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11051 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11086 | 7 | — | 0170-catalogs.js |
| catName | 11130 | 1 | — | 0170-catalogs.js |
| openCatalog | 11265 | 73 | — | 0170-catalogs.js |
| catalogRow | 11338 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11371 | 11 | — | 0170-catalogs.js |
| useItem | 11382 | 5 | — | 0170-catalogs.js |
| unitText | 11424 | 5 | — | 0170-catalogs.js |
| loadSugData | 11429 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11436 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11464 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11475 | 15 | — | 0170-catalogs.js |
| unitsIn | 11492 | 14 | — | 0170-catalogs.js |
| unitNote | 11506 | 1 | — | 0170-catalogs.js |
| conversionChips | 11508 | 13 | — | 0170-catalogs.js |
| nameChips | 11523 | 40 | — | 0170-catalogs.js |
| unitCategory | 11564 | 4 | — | 0170-catalogs.js |
| showSuggest | 11568 | 11 | — | 0170-catalogs.js |
| applySuggest | 11580 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 11601 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11641 | 62 | — | 0170-catalogs.js |
| argContext | 11708 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11726 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11761 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11789 | 1 | — | 0180-plot.js |
| topParts | 11791 | 12 | — | 0180-plot.js |
| topEquals | 11804 | 9 | — | 0180-plot.js |
| lineItems | 11816 | 28 | — | 0180-plot.js |
| equal2dKey | 11848 | 1 | — | 0180-plot.js |
| equal2dFor | 11849 | 9 | — | 0180-plot.js |
| plotItems | 11858 | 7 | — | 0180-plot.js |
| boxKind | 11866 | 1 | — | 0180-plot.js |
| tRange | 11868 | 1 | — | 0180-plot.js |
| sampleCurve | 11870 | 27 | — | 0180-plot.js |
| marchCells | 11899 | 48 | — | 0180-plot.js |
| gridAxis | 11947 | 1 | — | 0180-plot.js |
| computeImplicit | 11949 | 45 | — | 0180-plot.js |
| implicitWindow | 11995 | 8 | — | 0180-plot.js |
| shownExpr | 12006 | 1 | — | 0180-plot.js |
| setItems | 12007 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12044 | 1 | — | 0190-sliders.js |
| sliderLetters | 12046 | 13 | — | 0190-sliders.js |
| withSliders | 12060 | 4 | — | 0190-sliders.js |
| sliderOf | 12067 | 9 | — | 0190-sliders.js |
| sliderSet | 12076 | 5 | — | 0190-sliders.js |
| sliderNum | 12082 | 5 | — | 0190-sliders.js |
| sliderValues | 12087 | 5 | — | 0190-sliders.js |
| sliderShown | 12092 | 1 | — | 0190-sliders.js |
| sliderBox | 12095 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12221 | 22 | — | 0190-sliders.js |
| sliderGif | 12245 | 39 | — | 0190-sliders.js |
| frameWithBand | 12285 | 12 | — | 0190-sliders.js |
| closedCurve | 12299 | 6 | — | 0190-sliders.js |
| selfCrossings | 12311 | 35 | — | 0190-sliders.js |
| crossesItself | 12346 | 38 | — | 0190-sliders.js |
| overlapShare | 12387 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12423 | 1 | — | 0190-sliders.js |
| curveValue | 12424 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12438 | 23 | — | 0190-sliders.js |
| computeCurves | 12461 | 9 | — | 0190-sliders.js |
| curvesBox | 12471 | 8 | — | 0190-sliders.js |
| drawCurves | 12479 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12499 | 10 | — | 0190-sliders.js |
| openPlot | 12509 | 174 | — | 0190-sliders.js |
| openPlotWith | 12691 | 30 | — | 0190-sliders.js |
| askEngine | 12727 | 4 | — | 0190-sliders.js |
| numValue | 12735 | 4 | — | 0190-sliders.js |
| exactText | 12740 | 4 | — | 0190-sliders.js |
| applyPending | 12745 | 35 | — | 0190-sliders.js |
| compute | 12780 | 84 | — | 0190-sliders.js |
| autoView | 12864 | 50 | — | 0190-sliders.js |
| ctlRoom | 12915 | 4 | — | 0190-sliders.js |
| withoutRoom | 12920 | 5 | — | 0190-sliders.js |
| gifRoom | 12926 | 5 | — | 0190-sliders.js |
| niceStep | 12931 | 6 | — | 0190-sliders.js |
| engineNum | 12938 | 3 | — | 0190-sliders.js |
| fmt | 12942 | 7 | — | 0190-sliders.js |
| gridValues | 12951 | 8 | — | 0190-sliders.js |
| viewOk | 12960 | 4 | — | 0190-sliders.js |
| draw | 12964 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13075 | 27 | — | 0190-sliders.js |
| shortValue | 13104 | 10 | — | 0190-sliders.js |
| zoom | 13114 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13145 | 134 | — | 0190-sliders.js |
| showPoint | 13279 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13305 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13351 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13352 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13357 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13373 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13377 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13378 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13393 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13419 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13426 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13441 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13486 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13489 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13498 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13509 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13520 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13531 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13555 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13568 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13589 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13596 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13603 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13622 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13640 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13642 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13655 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13684 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13689 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13702 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13710 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13712 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13731 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13754 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13760 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13767 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13786 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13812 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13824 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13837 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13844 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13845 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13847 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13848 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13854 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13871 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13898 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13965 | 56 | — | 0230-area.js |
| syncAreaBox | 14022 | 8 | — | 0230-area.js |
| setAreaOpen | 14032 | 11 | — | 0230-area.js |
| revToggled | 14045 | 11 | — | 0230-area.js |
| revFailed | 14064 | 6 | — | 0230-area.js |
| revLit | 14070 | 1 | — | 0230-area.js |
| revTo3d | 14071 | 25 | — | 0230-area.js |
| revHint | 14098 | 5 | — | 0230-area.js |
| revReady | 14105 | 7 | — | 0230-area.js |
| buildShapes | 14116 | 27 | — | 0230-area.js |
| buildShapes2d | 14143 | 1 | — | 0230-area.js |
| drawShape2d | 14146 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14157 | 19 | — | 0230-area.js |
| areaG | 14176 | 1 | — | 0230-area.js |
| areaTyped | 14180 | 1 | — | 0230-area.js |
| areaPairChanged | 14181 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14248 | 16 | — | 0230-area.js |
| findCrossings | 14266 | 32 | — | 0230-area.js |
| niceNumber | 14300 | 14 | — | 0230-area.js |
| short | 14314 | 1 | — | 0230-area.js |
| numberPart | 14316 | 4 | — | 0230-area.js |
| splitRoots | 14321 | 8 | — | 0230-area.js |
| computeArea | 14332 | 9 | — | 0230-area.js |
| areaKey | 14342 | 4 | — | 0230-area.js |
| showAreaMode | 14346 | 7 | — | 0230-area.js |
| setAreaMode | 14353 | 11 | — | 0230-area.js |
| revealArea | 14365 | 9 | — | 0230-area.js |
| computeAreaOnly | 14375 | 72 | — | 0230-area.js |
| numberPartVec | 14447 | 1 | — | 0230-area.js |
| seriesY | 14450 | 11 | — | 0230-area.js |
| drawArea | 14461 | 88 | — | 0230-area.js |
| fmtK | 14550 | 5 | — | 0230-area.js |
| revState | 14556 | 4 | — | 0230-area.js |
| revUndoable | 14560 | 12 | — | 0230-area.js |
| revRestore | 14572 | 7 | — | 0230-area.js |
| revOpen | 14580 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14599 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14600 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14602 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14605 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14614 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14617 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14629 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14663 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14670 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14678 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14698 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14708 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14712 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14767 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14769 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14907 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14934 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15013 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15155 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15187 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15200 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15216 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15217 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15219 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15231 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15244 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15251 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15255 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15266 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15472 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15489 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15655 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15673 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15676 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15700 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15720 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15727 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15752 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15765 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15831 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15944 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15979 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15992 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16021 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16043 | 1 | — | 0260-volume.js |
| shapeTo3d | 16045 | 7 | — | 0260-volume.js |
| buildVolume3d | 16052 | 141 | — | 0260-volume.js |
| volumeAuto | 16195 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16207 | 5 | — | 0260-volume.js |
| drawSphere | 16214 | 25 | — | 0260-volume.js |
| clearVolume | 16240 | 8 | — | 0260-volume.js |
| setVolumeShade | 16250 | 14 | — | 0260-volume.js |
| solidNow | 16272 | 7 | — | 0260-volume.js |
| showSolidValues | 16279 | 17 | — | 0260-volume.js |
| solidRefresh | 16297 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16302 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16309 | 30 | — | 0260-volume.js |
| volumeSetup | 16340 | 10 | — | 0260-volume.js |
| realRegion | 16360 | 9 | — | 0260-volume.js |
| findRealRegion | 16369 | 58 | — | 0260-volume.js |
| signChanges | 16428 | 9 | — | 0260-volume.js |
| polar | 16437 | 1 | — | 0260-volume.js |
| regionExpr | 16440 | 6 | — | 0260-volume.js |
| regionNumeric | 16448 | 10 | — | 0260-volume.js |
| regionDigits | 16459 | 1 | — | 0260-volume.js |
| regionExact | 16465 | 1 | — | 0260-volume.js |
| regionIntegral | 16468 | 9 | — | 0260-volume.js |
| aboutValue | 16478 | 1 | — | 0260-volume.js |
| computeVolume | 16481 | 32 | — | 0260-volume.js |
| encOffer | 16516 | 9 | — | 0260-volume.js |
| computeSurface | 16527 | 64 | — | 0260-volume.js |
| encD | 16614 | 1 | — | 0260-volume.js |
| encGrid | 16616 | 5 | — | 0260-volume.js |
| encParts | 16622 | 22 | — | 0260-volume.js |
| encEdge | 16646 | 14 | — | 0260-volume.js |
| nearSimples | 16661 | 12 | — | 0260-volume.js |
| nearSimple | 16673 | 1 | — | 0260-volume.js |
| shiftSq | 16675 | 1 | — | 0260-volume.js |
| encValues | 16677 | 1 | — | 0260-volume.js |
| encRound | 16679 | 39 | — | 0260-volume.js |
| encRect | 16720 | 33 | — | 0260-volume.js |
| encSum | 16755 | 28 | — | 0260-volume.js |
| encNumeric | 16785 | 6 | — | 0260-volume.js |
| encText | 16792 | 12 | — | 0260-volume.js |
| encExpr | 16806 | 13 | — | 0260-volume.js |
| encIntegral | 16821 | 20 | — | 0260-volume.js |
| encRegion | 16844 | 34 | — | 0260-volume.js |
| computeEnclosed | 16879 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16968 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16969 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16983 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17000 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17002 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17101 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17173 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17190 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17190 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17192 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17199 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17214 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17222 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17228 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17262 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17272 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17283 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17367 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17373 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17391 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17464 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17466 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17475 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17500 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17531 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17597 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17617 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17630 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17641 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17642 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17648 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17698 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17699 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17705 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17729 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17738 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17769 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17776 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17779 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17786 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17804 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17808 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17823 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17828 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17829 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 18004 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18017 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18067 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18075 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18091 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18125 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18143 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18144 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18151 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18157 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18169 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18174 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18189 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18208 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18229 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18279 | 10 | — | 0290-3d-plot-1.js |
| labText | 18290 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18293 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18294 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18305 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18320 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18325 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18344 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18359 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18388 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18390 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18392 | 1 | — | 0290-3d-plot-1.js |
| digits | 18394 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18404 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18408 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18415 | 29 | — | 0290-3d-plot-1.js |
| digText | 18445 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18454 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18456 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18458 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18462 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18474 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18554 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18563 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18579 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18586 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18750 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18777 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18806 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18827 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18839 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18852 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18865 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18925 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18928 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18957 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19035 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19066 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19108 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19154 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19161 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19167 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19176 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19181 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19187 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19188 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19189 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19193 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19194 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19195 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19203 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19255 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19279 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19336 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19366 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19397 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19421 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19428 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19483 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19490 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19701 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19720 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19763 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19766 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19767 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19769 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19773 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19779 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19894 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19942 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19962 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20097 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20110 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20167 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20288 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20453 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20496 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20696 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20717 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20719 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20730 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20749 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20780 | 1 | — | 0310-3d-plot-3.js |
| pp | 20782 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20785 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20792 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20802 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20809 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20847 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20887 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20895 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20902 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20932 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20934 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20941 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20958 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20972 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21047 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21162 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21232 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21261 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21314 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21339 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21398 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21410 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21662 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21666 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22449 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22462 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22483 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22514 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22734 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22735 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22737 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22746 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22747 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22749 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22752 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22753 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22759 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22770 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22771 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22784 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22817 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22829 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22849 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22872 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22896 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22917 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22932 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22952 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22977 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22987 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23010 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23039 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23561 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23567 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23569 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23588 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23646 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23650 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23656 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23664 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23676 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23876 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23879 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23882 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23883 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23884 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23910 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23917 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23929 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23938 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23958 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23981 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23987 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23991 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24010 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24048 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24092 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24126 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24128 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24129 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24135 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24137 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24149 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24162 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24174 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24185 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24204 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24217 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24239 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24246 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24258 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24263 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24308 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24336 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24351 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24388 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24456 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24665 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24690 | 14 | — | 0380-user-definitions.js |
| noteNames | 24705 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24717 | 20 | — | 0380-user-definitions.js |
| openDefs | 24737 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24886 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24894 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24912 | 9 | — | 0390-exchange-rates.js |
| openRates | 24921 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24955 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24962 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24973 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24983 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 25018 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25033 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 25044 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25055 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 25065 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25101 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25114 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25121 | 12 | — | 0400-history-search-selection.js |
| selMore | 25133 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25163 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25168 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25179 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25183 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25196 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25201 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25226 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25251 | 12 | — | 0410-memory-keys.js |
| showMemory | 25263 | 4 | — | 0410-memory-keys.js |
| memOp | 25267 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 25319 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 25336 | 9 | — | 0420-what-is-new.js |
| newsOlder | 25346 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 25352 | 5 | — | 0420-what-is-new.js |
| closeNews | 25359 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25360 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25405 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25428 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25429 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25432 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25443 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25445 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25474 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25484 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25489 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25498 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25548 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25550 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25566 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25575 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25583 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25600 | 20 | — | 0430-display-digits-per-screen.js |
| decSmall | 25621 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25639 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25646 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25662 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25665 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25671 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25680 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25690 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25701 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25724 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25745 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25746 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25760 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25766 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25772 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25787 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25887 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25915 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25921 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25930 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 25937 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25946 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25951 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25956 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25957 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25958 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25967 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25972 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25983 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25990 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26014 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26017 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26034 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26065 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26072 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26075 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26078 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26082 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26093 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26112 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26327 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26345 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26347 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26355 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26358 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26367 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26374 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26381 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26409 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26410 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26414 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26426 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26440 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26502 | 28 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26534 | 72 | — | 0440-everyday-calculations.js |
| splitExact | 26614 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26627 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26660 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26723 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26725 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26761 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26768 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26770 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26771 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 26773 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 26773 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26774 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26776 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26777 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 26780 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26784 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26784 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26786 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26787 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26788 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26790 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26792 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26805 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26811 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26814 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26815 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26819 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26878 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26888 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26898 | 94 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26998 | 77 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27077 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 27126 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27199 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27239 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27244 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27250 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 27308 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27315 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27317 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27337 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27338 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27339 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27341 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27344 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27345 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27391 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27406 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27410 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27416 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27422 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27468 | 1 | — | 0450-conversion.js |
| fuelFrom | 27469 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27472 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27491 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27493 | 5 | — | 0460-statistics-1.js |
| statNum | 27499 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27514 | 5 | — | 0460-statistics-1.js |
| statVal | 27523 | 4 | — | 0460-statistics-1.js |
| statPlain | 27534 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27555 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27567 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27578 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27591 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27598 | 4 | — | 0460-statistics-1.js |
| statMedian | 27608 | 1 | — | 0460-statistics-1.js |
| statSum | 27612 | 5 | — | 0460-statistics-1.js |
| statOne | 27618 | 17 | — | 0460-statistics-1.js |
| allSame | 27638 | 1 | — | 0460-statistics-1.js |
| statLine | 27641 | 17 | — | 0460-statistics-1.js |
| statR2 | 27660 | 10 | — | 0460-statistics-1.js |
| statModels | 27671 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27790 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27800 | 14 | — | 0460-statistics-1.js |
| slipKey | 27842 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27844 | 155 | — | 0460-statistics-1.js |
| importDecode | 28014 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28031 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28052 | 7 | — | 0460-statistics-1.js |
| importParse | 28060 | 33 | — | 0460-statistics-1.js |
| importFailText | 28093 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28104 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 28119 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28194 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28219 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28225 | 2 | — | 0460-statistics-1.js |
| noteWord | 28228 | 1 | — | 0460-statistics-1.js |
| noteUses | 28230 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28239 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28890 | 9 | — | 0460-statistics-1.js |
| DISTS | 28900 | 7 | — | 0460-statistics-1.js |
| distCheck | 28909 | 7 | — | 0460-statistics-1.js |
| distPdf | 28917 | 14 | — | 0460-statistics-1.js |
| distMoments | 28932 | 7 | — | 0470-statistics-2.js |
| distRange | 28939 | 8 | — | 0470-statistics-2.js |
| distExpr | 28953 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28970 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29013 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29041 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29057 | 8 | — | 0470-statistics-2.js |
| tickNum | 29065 | 1 | — | 0470-statistics-2.js |
| binStep | 29069 | 10 | — | 0470-statistics-2.js |
| statPoly | 29080 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 29101 | 1 | — | 0470-statistics-2.js |
| fitLocked | 29103 | 1 | — | 0470-statistics-2.js |
| statsWith | 29107 | 6 | — | 0470-statistics-2.js |
| openStatsTool | 29113 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29813 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 30176 | 1 | — | 0480-tools-1.js |
| toolMatches | 30177 | 6 | — | 0480-tools-1.js |
| toolTexts | 30188 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30201 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30210 | 4 | — | 0480-tools-1.js |
| toolMoment | 30219 | 1 | — | 0480-tools-1.js |
| toolCopy | 30220 | 1 | — | 0480-tools-1.js |
| toolKeep | 30221 | 1 | — | 0480-tools-1.js |
| toolMemo | 30223 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30224 | 1 | — | 0480-tools-1.js |
| itApi | 30225 | 8 | — | 0480-tools-1.js |
| loadCAD | 30234 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30240 | 4 | — | 0480-tools-1.js |
| cadApi | 30244 | 12 | — | 0480-tools-1.js |
| openCAD | 30256 | 4 | — | 0480-tools-1.js |
| pickCad | 30262 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30287 | 8 | — | 0480-tools-1.js |
| cadArrived | 30295 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30322 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30325 | 4 | — | 0480-tools-1.js |
| arApi | 30331 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30338 | 3 | — | 0480-tools-1.js |
| loadTech | 30344 | 4 | — | 0480-tools-1.js |
| jsonOf | 30348 | 1 | — | 0480-tools-1.js |
| techApi | 30349 | 23 | — | 0480-tools-1.js |
| openTech | 30372 | 3 | — | 0480-tools-1.js |
| addToolLine | 30377 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30388 | 1 | — | 0480-tools-1.js |
| itKindOf | 30393 | 15 | — | 0480-tools-1.js |
| itWork | 30408 | 4 | — | 0480-tools-1.js |
| itPreview | 30413 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30421 | 6 | — | 0480-tools-1.js |
| updateItBand | 30430 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30446 | 3 | — | 0480-tools-1.js |
| useTool | 30449 | 11 | — | 0480-tools-1.js |
| toolRow | 30460 | 5 | — | 0480-tools-1.js |
| openTools | 30465 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30508 | 2 | — | 0480-tools-1.js |
| PV | 30511 | 23 | — | 0480-tools-1.js |
| PHYS | 30536 | 144 | — | 0480-tools-1.js |
| sigDigits | 30681 | 8 | — | 0480-tools-1.js |
| sigRound | 30691 | 13 | — | 0480-tools-1.js |
| unitShow | 30705 | 1 | — | 0480-tools-1.js |
| supNum | 30706 | 1 | — | 0480-tools-1.js |
| unitDim | 30709 | 8 | — | 0480-tools-1.js |
| physValue | 30719 | 11 | — | 0480-tools-1.js |
| physParse | 30731 | 6 | — | 0480-tools-1.js |
| physSolve | 30738 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30778 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30975 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30976 | 1 | — | 0480-tools-1.js |
| prRng | 30979 | 5 | — | 0480-tools-1.js |
| prGcd | 30984 | 1 | — | 0480-tools-1.js |
| prQ | 30985 | 1 | — | 0480-tools-1.js |
| prQtext | 30986 | 1 | — | 0480-tools-1.js |
| prPoly | 30989 | 9 | — | 0480-tools-1.js |
| prMake | 30999 | 75 | — | 0480-tools-1.js |
| prSteps | 31075 | 1 | — | 0480-tools-1.js |
| prAsk | 31076 | 6 | — | 0480-tools-1.js |
| prAnswer | 31083 | 8 | — | 0480-tools-1.js |
| prParts | 31092 | 7 | — | 0480-tools-1.js |
| prJudge | 31100 | 23 | — | 0480-tools-1.js |
| prHint | 31124 | 11 | — | 0480-tools-1.js |
| prRedo | 31135 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 31136 | 1 | — | 0480-tools-1.js |
| prRedoDel | 31137 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 31141 | 2 | — | 0480-tools-1.js |
| prIsIT | 31143 | 1 | — | 0480-tools-1.js |
| prSub | 31144 | 1 | — | 0480-tools-1.js |
| prGroup4 | 31145 | 1 | — | 0480-tools-1.js |
| prMakeIT | 31146 | 76 | — | 0480-tools-1.js |
| prAskIT | 31222 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31248 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31260 | 18 | — | 0480-tools-1.js |
| prHintIT | 31279 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31307 | 32 | — | 0480-tools-1.js |
| itGoName | 31455 | 6 | — | 0490-tools-2.js |
| itGo | 31461 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31466 | 23 | — | 0490-tools-2.js |
| openITIndex | 31489 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31503 | 13 | — | 0490-tools-2.js |
| prPrint | 31516 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31526 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31636 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31720 | 1 | — | 0490-tools-2.js |
| cardOf | 31729 | 1 | — | 0490-tools-2.js |
| levelName | 31730 | 1 | — | 0490-tools-2.js |
| openLearn | 31731 | 30 | — | 0490-tools-2.js |
| cardGraph | 31762 | 34 | — | 0490-tools-2.js |
| cardExample | 31797 | 18 | — | 0490-tools-2.js |
| cardSection | 31815 | 1 | — | 0490-tools-2.js |
| symLearned | 31832 | 1 | — | 0490-tools-2.js |
| symDictInto | 31833 | 26 | — | 0490-tools-2.js |
| symExample | 31861 | 5 | — | 0490-tools-2.js |
| symSlider | 31867 | 23 | — | 0490-tools-2.js |
| openSymCard | 31891 | 25 | — | 0490-tools-2.js |
| openSymPractice | 31918 | 33 | — | 0490-tools-2.js |
| openCard | 31952 | 34 | — | 0490-tools-2.js |
| autoArgs | 31987 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31997 | 27 | — | 0490-tools-2.js |
| keyWhere | 32028 | 8 | — | 0490-tools-2.js |
| howShown | 32036 | 1 | — | 0490-tools-2.js |
| howGo | 32037 | 1 | — | 0490-tools-2.js |
| howRow | 32038 | 9 | — | 0490-tools-2.js |
| cardForLine | 32048 | 24 | — | 0490-tools-2.js |
| cardKeys | 32073 | 1 | — | 0490-tools-2.js |
| cardHow | 32078 | 7 | — | 0490-tools-2.js |
| lsE | 32086 | 1 | — | 0490-tools-2.js |
| lsS | 32087 | 1 | — | 0490-tools-2.js |
| lessonFill | 32098 | 10 | — | 0490-tools-2.js |
| prHow | 32109 | 1 | — | 0490-tools-2.js |
| unitSheet | 32112 | 10 | — | 0490-tools-2.js |
| newestLine | 32125 | 1 | — | 0490-tools-2.js |
| openToolId | 32126 | 1 | — | 0490-tools-2.js |
| open3dTry | 32127 | 7 | — | 0490-tools-2.js |
| needLine | 32134 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 32135 | 36 | — | 0490-tools-2.js |
| openAppCard | 32171 | 9 | — | 0490-tools-2.js |
| ownFormulas | 32190 | 4 | — | 0490-tools-2.js |
| openAreaTool | 32195 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 32203 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 32215 | 8 | — | 0500-lists.js |
| openLists | 32223 | 6 | — | 0500-lists.js |
| recalcWithDigits | 32233 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 32286 | 2 | — | 0510-result-actions.js |
| copyActs | 32288 | 1 | — | 0510-result-actions.js |
| valueSheet | 32289 | 6 | — | 0510-result-actions.js |
| resultSheet | 32297 | 12 | — | 0510-result-actions.js |
| shownToEngine | 32311 | 7 | — | 0510-result-actions.js |
| keepResult | 32323 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32484 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32686 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32719 | 10 | — | 0520-settings.js |
| fitBar | 32733 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32744 | 10 | — | 0520-settings.js |
| precisionSheet | 32755 | 14 | — | 0520-settings.js |
| cycle | 32769 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32795 | 5 | — | 0530-about.js |
| shareApp | 32801 | 6 | — | 0530-about.js |
| sendFeedback | 32809 | 9 | — | 0530-about.js |
| openAbout | 32818 | 51 | — | 0530-about.js |
| loadLicenses | 32870 | 10 | — | 0530-about.js |
| openLicenses | 32880 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32913 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32950 | 5 | — | 0540-pro.js |
| openTerms | 32958 | 1 | — | 0540-pro.js |
| cautionLine | 32964 | 4 | — | 0540-pro.js |
| joinSentences | 32969 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32974 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32986 | 1 | — | 0540-pro.js |
| PRO_LINE | 32988 | 24 | — | 0540-pro.js |
| PRO_INFO | 33013 | 32 | — | 0540-pro.js |
| proFeatures | 33049 | 7 | — | 0540-pro.js |
| proIco | 33079 | 6 | — | 0540-pro.js |
| freeFeatures | 33086 | 6 | — | 0540-pro.js |
| openPro | 33092 | 7 | — | 0540-pro.js |
| proStrip | 33103 | 18 | — | 0540-pro.js |
| fillPro | 33121 | 78 | — | 0540-pro.js |
| buyPro | 33199 | 4 | — | 0540-pro.js |
| restorePro | 33203 | 5 | — | 0540-pro.js |
| proChanged | 33209 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 33225 | 30 | — | 0550-export.js |
| plainNumber | 33256 | 5 | — | 0550-export.js |
| clearHistImport | 33269 | 4 | histImport | 0550-export.js |
| importHistory | 33273 | 6 | histImport | 0550-export.js |
| fitFormOk | 33293 | 1 | — | 0550-export.js |
| histArith | 33294 | 15 | — | 0550-export.js |
| histValueOk | 33309 | 1 | — | 0550-export.js |
| histDec | 33317 | 1 | — | 0550-export.js |
| histKindCell | 33323 | 1 | — | 0550-export.js |
| histSolFits | 33329 | 7 | — | 0550-export.js |
| histValueFits | 33339 | 13 | — | 0550-export.js |
| histToolFromFile | 33356 | 15 | — | 0550-export.js |
| histKeyExpr | 33372 | 1 | — | 0550-export.js |
| histFromComma | 33374 | 7 | — | 0550-export.js |
| histFromFile | 33385 | 6 | — | 0550-export.js |
| histExprFromFile | 33394 | 4 | — | 0550-export.js |
| histMinute | 33400 | 1 | — | 0550-export.js |
| histFileSame | 33413 | 21 | — | 0550-export.js |
| histAnswerKey | 33437 | 6 | — | 0550-export.js |
| histSameLine | 33443 | 7 | — | 0550-export.js |
| renumberRead | 33454 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33467 | 6 | — | 0550-export.js |
| parseHistoryFile | 33474 | 66 | — | 0550-export.js |
| histCsvKey | 33547 | 1 | — | 0550-export.js |
| readHistoryFile | 33556 | 66 | histPinned | 0550-export.js |
| historyFileText | 33626 | 1 | — | 0550-export.js |
| exportHistory | 33629 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33660 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33665 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33673 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33683 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33689 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33698 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33716 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33746 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33769 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33776 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33811 | 7 | — | 0570-back-pause.js |
| resetKeys | 33822 | 20 | — | 0570-back-pause.js |
| resetSheet | 33842 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33867 | 12 | — | 0570-back-pause.js |
| undoReady | 33881 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33885 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33887 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33890 | 7 | — | 0570-back-pause.js |
| resetAll | 33897 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33927 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33933 | 10 | — | 0570-back-pause.js |
| resetUndo | 33943 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 34003 | 7 | — | 0570-back-pause.js |
| backupPartOf | 34012 | 9 | — | 0570-back-pause.js |
| plainObj | 34021 | 1 | — | 0570-back-pause.js |
| nameOk | 34023 | 1 | — | 0570-back-pause.js |
| textOk | 34024 | 1 | — | 0570-back-pause.js |
| defVarOk | 34025 | 1 | — | 0570-back-pause.js |
| defFuncOk | 34026 | 1 | — | 0570-back-pause.js |
| symIdsOk | 34029 | 2 | — | 0570-back-pause.js |
| backupValue | 34032 | 44 | — | 0570-back-pause.js |
| backupCheck | 34079 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 34128 | 4 | — | 0570-back-pause.js |
| utf8Size | 34153 | 10 | — | 0570-back-pause.js |
| megabytes | 34163 | 1 | — | 0570-back-pause.js |
| groupedInt | 34164 | 1 | — | 0570-back-pause.js |
| backupOver | 34166 | 35 | — | 0570-back-pause.js |
| backupData | 34202 | 23 | — | 0570-back-pause.js |
| backupExport | 34225 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 34262 | 12 | — | 0570-back-pause.js |
| backupImportPick | 34276 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 34294 | 13 | — | 0570-back-pause.js |
| backupArrived | 34308 | 7 | — | 0570-back-pause.js |
| backupSheet | 34316 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 34342 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34391 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34392 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34425 | 3 | — | 0580-boot.js |
| activeSkin | 34428 | 1 | — | 0580-boot.js |
| skinFace | 34430 | 6 | — | 0580-boot.js |
| openSettingAt | 34437 | 8 | — | 0580-boot.js |
| openThemes | 34446 | 5 | — | 0580-boot.js |
| closeSkinTip | 34456 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34457 | 21 | skinTip | 0580-boot.js |
| tellBars | 34481 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34491 | 7 | — | 0580-boot.js |
| addKeyHint | 34499 | 4 | — | 0580-boot.js |
| syncKeyHints | 34503 | 6 | — | 0580-boot.js |
| fitKeyHints | 34511 | 13 | — | 0580-boot.js |
| applyTheme | 34525 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34556 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34580 | 20 | — | 0580-boot.js |
| chooseLanguage | 34603 | 5 | — | 0580-boot.js |
| langAutoLabel | 34609 | 5 | — | 0580-boot.js |
| langAutoNote | 34614 | 1 | — | 0580-boot.js |
| setLanguage | 34615 | 25 | — | 0580-boot.js |
| boot | 34664 | 28 | — | 0580-boot.js |
| startupMark | 34697 | 8 | — | 0580-boot.js |
| startEngine | 34705 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
