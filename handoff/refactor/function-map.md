# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,153、ページの関数の一番上の関数 1,489、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21511 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28720 | 681 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27861 | 643 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22884 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21255 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4686 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25851 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24276 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15111 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 31923 | 198 | settings | 0520-settings.js |
| liquidPaint | 20341 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8112 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openProfileTool | 23503 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 30361 | 185 | tools | 0480-tools-1.js |
| surfacePaint | 19335 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12363 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17674 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15334 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18431 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20133 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29401 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27466 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24553 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30119 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15897 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14858 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14614 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 12990 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19807 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4154 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10371 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1296 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2244 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26081 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1195 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9843 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1303 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1750 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1985 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24727 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7280 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2209 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24833 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27739 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1300 | 43 | 2 | keepLine, releaseKept |
| histSel | 1276 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1305 | 7 | 2 | liveCell, liveCellOff |
| page | 1585 | 7 | 2 | setPage, settingsChanged |
| sugData | 11256 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33781 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1276 | 4 | 2 | closeNews, showNews |
| fromBand | 1306 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 443 | 3 | 2 | ansAgain, ansBack |
| committing | 4663 | 3 | 2 | commit, commitWork |
| skinTip | 33846 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1276 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1305 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1376 | 2 | 2 | autoFold, foldKeys |
| stopping | 4663 | 2 | 2 | commit, commitWork |
| refitT | 564 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 626 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1276 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1304 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4663 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10702 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11256 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11256 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32701 | 1 | 2 | clearHistImport, importHistory |
| S | 596 | 79 | 1 | openSettings |
| NF | 666 | 46 | 1 | applyNumFmt |
| commaMode | 666 | 36 | 1 | applyNumFmt |
| engineReady | 2757 | 11 | 1 | startEngine |
| ansNos | 1211 | 8 | 1 | setAnsNos |
| PRO | 812 | 6 | 1 | proChanged |
| keysFolded | 1794 | 6 | 1 | foldKeys |
| dualKeys | 1750 | 5 | 1 | applyDualKeys |
| histTouching | 1319 | 4 | 1 | histTouchEnd |
| rpnKeys | 1703 | 4 | 1 | buildKeypad |
| digitsSeen | 25363 | 4 | 1 | digitsMark |
| histReveal | 1309 | 3 | 1 | revealHistLine |
| pinch | 1436 | 3 | 1 | bindPinch |
| olderJob | 7280 | 3 | 1 | renderHistory |
| engineName | 32220 | 3 | 1 | startEngine |
| toastTimer | 284 | 2 | 1 | toast |
| ansFromPage | 453 | 2 | 1 | setAnsFromPage |
| memory | 1278 | 2 | 1 | memOp |
| liveRes | 1304 | 2 | 1 | showPreview |
| progEl | 1922 | 2 | 1 | progBand |
| previewTimer | 2757 | 2 | 1 | exprChanged |
| busyTimer | 4663 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 269 | 1 | — | 0020-helpers.js |
| trf | 272 | 1 | — | 0020-helpers.js |
| debounce | 277 | 1 | — | 0020-helpers.js |
| vibrate | 278 | 1 | — | 0020-helpers.js |
| own | 282 | 1 | — | 0020-helpers.js |
| toast | 287 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 300 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 305 | 4 | — | 0020-helpers.js |
| copyText | 311 | 4 | — | 0020-helpers.js |
| openUrl | 315 | 4 | — | 0020-helpers.js |
| manualLang | 329 | 1 | — | 0020-helpers.js |
| manualUrl | 330 | 1 | — | 0020-helpers.js |
| manualPdf | 331 | 1 | — | 0020-helpers.js |
| loadManual | 332 | 11 | — | 0020-helpers.js |
| openManualWeb | 344 | 4 | — | 0020-helpers.js |
| openManual | 349 | 13 | — | 0020-helpers.js |
| renderManual | 362 | 32 | — | 0020-helpers.js |
| manualGo | 394 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 459 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 542 | 1 | — | 0040-settings.js |
| clampText | 543 | 1 | — | 0040-settings.js |
| textFactor | 544 | 1 | — | 0040-settings.js |
| textScale | 545 | 1 | — | 0040-settings.js |
| histScale | 546 | 1 | — | 0040-settings.js |
| wrapMode | 554 | 1 | — | 0040-settings.js |
| wrapChars | 555 | 1 | — | 0040-settings.js |
| applyWrap | 556 | 5 | — | 0040-settings.js |
| applyTextSize | 565 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 581 | 5 | refitT | 0040-settings.js |
| setTextFactor | 588 | 8 | — | 0040-settings.js |
| saveSettings | 627 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 648 | 4 | — | 0050-number-format.js |
| localeFormat | 655 | 11 | — | 0050-number-format.js |
| groupLike | 673 | 14 | — | 0050-number-format.js |
| applyNumFmt | 688 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 707 | 13 | — | 0050-number-format.js |
| isDigit | 720 | 1 | — | 0050-number-format.js |
| ungroupDots | 726 | 4 | — | 0050-number-format.js |
| toInternal | 730 | 10 | — | 0050-number-format.js |
| toDisplay | 741 | 8 | — | 0050-number-format.js |
| mathSource | 752 | 13 | — | 0050-number-format.js |
| commaMath | 766 | 17 | — | 0050-number-format.js |
| decSign | 784 | 1 | — | 0050-number-format.js |
| formatProblem | 786 | 14 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 813 | 8 | — | 0060-pro.js |
| proOffered | 821 | 1 | — | 0060-pro.js |
| hasPro | 822 | 1 | — | 0060-pro.js |
| proGate | 893 | 6 | — | 0060-pro.js |
| maxPrecision | 899 | 1 | — | 0060-pro.js |
| try3dLeft | 909 | 4 | — | 0060-pro.js |
| can3d | 913 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 915 | 1 | — | 0060-pro.js |
| may3d | 917 | 1 | — | 0060-pro.js |
| open3dOk | 919 | 6 | — | 0060-pro.js |
| startTry3d | 925 | 6 | — | 0060-pro.js |
| endTry3d | 932 | 7 | — | 0060-pro.js |
| showTry3d | 939 | 1 | — | 0060-pro.js |
| trycadLeft | 944 | 1 | — | 0060-pro.js |
| trycadMark | 948 | 1 | — | 0060-pro.js |
| trycadWasOn | 949 | 1 | — | 0060-pro.js |
| cadOk | 950 | 12 | — | 0060-pro.js |
| endTrycad | 962 | 6 | — | 0060-pro.js |
| left3d | 970 | 6 | — | 0060-pro.js |
| reviewApi | 1000 | 4 | — | 0060-pro.js |
| reviewRec | 1004 | 1 | — | 0060-pro.js |
| installTime | 1012 | 6 | — | 0060-pro.js |
| reviewWhy | 1019 | 17 | — | 0060-pro.js |
| reviewMoment | 1037 | 6 | — | 0060-pro.js |
| askReview | 1043 | 6 | — | 0060-pro.js |
| reviewNote | 1049 | 1 | — | 0060-pro.js |
| noteUse | 1055 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1060 | 8 | — | 0060-pro.js |
| reviewDone | 1069 | 7 | — | 0060-pro.js |
| decimalsOnly | 1083 | 1 | — | 0060-pro.js |
| optsFor | 1084 | 4 | — | 0060-pro.js |
| addNotes | 1091 | 4 | — | 0060-pro.js |
| exactBeside | 1098 | 4 | — | 0060-pro.js |
| plainerForms | 1102 | 16 | — | 0060-pro.js |
| engineOpts | 1118 | 7 | — | 0060-pro.js |
| timeLimit | 1128 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1148 | 14 | — | 0070-history.js |
| histLineCheck | 1183 | 1 | — | 0070-history.js |
| numberLines | 1196 | 6 | histNo | 0070-history.js |
| ansSkip | 1210 | 1 | — | 0070-history.js |
| setAnsNos | 1219 | 4 | ansNos | 0070-history.js |
| ansOf | 1225 | 13 | — | 0070-history.js |
| ansFollowHistory | 1240 | 12 | — | 0070-history.js |
| ansNowIndex | 1253 | 6 | — | 0070-history.js |
| saveHistoryNow | 1266 | 1 | — | 0070-history.js |
| trimHistory | 1269 | 6 | — | 0070-history.js |
| clip | 1281 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1330 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1336 | 1 | — | 0080-elements-1.js |
| histUser | 1337 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1338 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1364 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1379 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1390 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1412 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1418 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1437 | 1 | — | 0080-elements-1.js |
| pinchApply | 1440 | 9 | — | 0080-elements-1.js |
| freezeLong | 1453 | 9 | — | 0080-elements-1.js |
| thawLong | 1462 | 1 | — | 0080-elements-1.js |
| bindPinch | 1463 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1571 | 1 | — | 0080-elements-1.js |
| makeKey | 1610 | 43 | — | 0080-elements-1.js |
| bindPress | 1656 | 26 | — | 0080-elements-1.js |
| openVarPop | 1685 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1699 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1704 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1752 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1775 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1776 | 12 | — | 0080-elements-1.js |
| foldKeys | 1795 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1811 | 35 | — | 0080-elements-1.js |
| setPage | 1846 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1859 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1872 | 9 | — | 0080-elements-1.js |
| progOn | 1892 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1893 | 4 | — | 0080-elements-1.js |
| progType | 1898 | 7 | — | 0080-elements-1.js |
| progInt | 1906 | 5 | — | 0080-elements-1.js |
| progParts | 1911 | 11 | — | 0080-elements-1.js |
| progBand | 1923 | 10 | progEl | 0080-elements-1.js |
| progSave | 1933 | 1 | — | 0080-elements-1.js |
| rpnClean | 1949 | 9 | — | 0080-elements-1.js |
| rpnItem | 1959 | 8 | — | 0080-elements-1.js |
| rpnLine | 1968 | 1 | — | 0080-elements-1.js |
| rpnFill | 1970 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1977 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1984 | 1 | — | 0080-elements-1.js |
| rpnSave | 1986 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1987 | 1 | — | 0080-elements-1.js |
| rpnKey | 1991 | 7 | — | 0080-elements-1.js |
| rpnArg | 2001 | 14 | — | 0080-elements-1.js |
| rpnWork | 2018 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2028 | 1 | — | 0080-elements-1.js |
| rpnTake | 2029 | 15 | — | 0080-elements-1.js |
| rpnOp | 2044 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2069 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2080 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2091 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2097 | 7 | — | 0080-elements-1.js |
| rpnShown | 2108 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2121 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2152 | 6 | — | 0080-elements-1.js |
| progRefresh | 2159 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2164 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2210 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2215 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2233 | 8 | — | 0080-elements-1.js |
| tgt | 2245 | 1 | — | 0080-elements-1.js |
| targetChanged | 2246 | 1 | — | 0080-elements-1.js |
| boxSelected | 2248 | 1 | — | 0080-elements-1.js |
| insert | 2249 | 32 | — | 0080-elements-1.js |
| naturalKey | 2286 | 17 | — | 0080-elements-1.js |
| naturalMove | 2305 | 11 | — | 0080-elements-1.js |
| mlOn | 2323 | 1 | — | 0080-elements-1.js |
| mlLoad | 2324 | 10 | — | 0080-elements-1.js |
| mlSetup | 2335 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2364 | 1 | — | 0080-elements-1.js |
| mlFromField | 2367 | 12 | — | 0080-elements-1.js |
| mlChanged | 2380 | 12 | — | 0080-elements-1.js |
| mlTidy | 2395 | 5 | — | 0080-elements-1.js |
| mlWords | 2401 | 5 | — | 0080-elements-1.js |
| mlTeX | 2411 | 15 | — | 0080-elements-1.js |
| mlInsert | 2427 | 11 | — | 0080-elements-1.js |
| mlAction | 2439 | 9 | — | 0080-elements-1.js |
| action | 2448 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2535 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2648 | 14 | — | 0080-elements-1.js |
| autosize | 2662 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2684 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2691 | 15 | — | 0080-elements-1.js |
| revealX | 2706 | 15 | — | 0080-elements-1.js |
| focusExpr | 2721 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2735 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2742 | 5 | — | 0090-elements-2.js |
| normalizeField | 2747 | 7 | — | 0090-elements-2.js |
| noteField | 2764 | 9 | — | 0090-elements-2.js |
| stepField | 2773 | 13 | — | 0090-elements-2.js |
| syncTyping | 2788 | 1 | — | 0090-elements-2.js |
| exprChanged | 2789 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2810 | 1 | — | 0090-elements-2.js |
| updateMathView | 2814 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2844 | 8 | — | 0090-elements-2.js |
| mathMarks | 2855 | 9 | — | 0090-elements-2.js |
| naturalSource | 2867 | 8 | — | 0090-elements-2.js |
| revealAt | 2875 | 10 | — | 0090-elements-2.js |
| revealIn | 2886 | 5 | — | 0090-elements-2.js |
| inputNotes | 2920 | 72 | — | 0090-elements-2.js |
| withNotes | 2993 | 10 | — | 0090-elements-2.js |
| previewFor | 3005 | 26 | — | 0090-elements-2.js |
| runPreview | 3031 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3069 | 16 | — | 0090-elements-2.js |
| shownText | 3086 | 6 | — | 0090-elements-2.js |
| displayResult | 3092 | 6 | — | 0090-elements-2.js |
| copyResultText | 3100 | 5 | — | 0090-elements-2.js |
| latexOf | 3108 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3142 | 20 | — | 0090-elements-2.js |
| ungroupText | 3164 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3170 | 4 | — | 0090-elements-2.js |
| resultText | 3174 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3185 | 40 | — | 0090-elements-2.js |
| supText | 3238 | 1 | — | 0090-elements-2.js |
| topApprox | 3240 | 13 | — | 0090-elements-2.js |
| resultLines | 3254 | 7 | — | 0090-elements-2.js |
| hasUnits | 3262 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3267 | 7 | — | 0090-elements-2.js |
| numberNodes | 3277 | 41 | — | 0090-elements-2.js |
| plainInto | 3319 | 13 | — | 0090-elements-2.js |
| groupText | 3338 | 14 | — | 0090-elements-2.js |
| mathWords | 3356 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3420 | 8 | — | 0090-elements-2.js |
| mjLoad | 3434 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3454 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3491 | 7 | — | 0090-elements-2.js |
| showResult | 3498 | 20 | — | 0090-elements-2.js |
| fitLines | 3520 | 27 | — | 0090-elements-2.js |
| mathResult | 3553 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3688 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3689 | 6 | — | 0090-elements-2.js |
| endsOpen | 3696 | 1 | — | 0090-elements-2.js |
| localMessage | 3697 | 11 | — | 0090-elements-2.js |
| sayable | 3716 | 1 | — | 0090-elements-2.js |
| POLE | 3717 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3718 | 1 | — | 0090-elements-2.js |
| typedCall | 3720 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3731 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3744 | 1 | — | 0100-giac-1.js |
| casKind | 3745 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3764 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3776 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3786 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3796 | 10 | — | 0100-giac-1.js |
| casHint | 3808 | 13 | — | 0100-giac-1.js |
| casLoad | 3824 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3828 | 9 | — | 0100-giac-1.js |
| casFailText | 3839 | 1 | — | 0100-giac-1.js |
| casPlain | 3846 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3847 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3852 | 6 | — | 0100-giac-1.js |
| casSame | 3859 | 5 | — | 0100-giac-1.js |
| casNum | 3880 | 6 | — | 0100-giac-1.js |
| casClose | 3888 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3893 | 1 | — | 0100-giac-1.js |
| listOf | 3894 | 1 | — | 0100-giac-1.js |
| casCheck | 3895 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4003 | 5 | — | 0100-giac-1.js |
| casDefinite | 4013 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4065 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4097 | 23 | — | 0100-giac-1.js |
| topSplit | 4121 | 9 | — | 0100-giac-1.js |
| casAngled | 4136 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4142 | 12 | — | 0100-giac-1.js |
| casTry | 4154 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4289 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4308 | 63 | — | 0100-giac-1.js |
| topArgs | 4372 | 10 | — | 0100-giac-1.js |
| engineForm | 4386 | 75 | — | 0100-giac-1.js |
| exactAgain | 4472 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4483 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4520 | 15 | — | 0100-giac-1.js |
| quantityName | 4535 | 1 | — | 0100-giac-1.js |
| dimText | 4537 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4549 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4554 | 25 | — | 0100-giac-1.js |
| showPreview | 4587 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4599 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4600 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4601 | 32 | — | 0100-giac-1.js |
| inchHint | 4636 | 7 | — | 0100-giac-1.js |
| inchNote | 4643 | 11 | — | 0100-giac-1.js |
| cutMessage | 4655 | 6 | — | 0100-giac-1.js |
| commit | 4674 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4686 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4934 | 1 | — | 0100-giac-1.js |
| keptStale | 4935 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4937 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4941 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4948 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 4992 | 19 | — | 0100-giac-1.js |
| releaseKept | 5013 | 31 | kept | 0100-giac-1.js |
| keptCut | 5049 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5097 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5118 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5128 | 16 | — | 0100-giac-1.js |
| definitionMade | 5144 | 27 | — | 0100-giac-1.js |
| setInput | 5172 | 8 | — | 0100-giac-1.js |
| ansResolved | 5186 | 13 | — | 0110-giac-2.js |
| ansAgain | 5204 | 22 | ansLater | 0110-giac-2.js |
| announce | 5249 | 7 | — | 0110-giac-2.js |
| formBoxes | 5282 | 1 | — | 0110-giac-2.js |
| cfRow | 5284 | 1 | — | 0110-giac-2.js |
| cfCol | 5285 | 1 | — | 0110-giac-2.js |
| cfOp | 5286 | 1 | — | 0110-giac-2.js |
| cfBig | 5287 | 1 | — | 0110-giac-2.js |
| cfT | 5288 | 1 | — | 0110-giac-2.js |
| cfLbl | 5289 | 1 | — | 0110-giac-2.js |
| textWidth | 5389 | 1 | — | 0110-giac-2.js |
| cfTeX | 5391 | 1 | — | 0110-giac-2.js |
| renderTeX | 5392 | 4 | — | 0110-giac-2.js |
| scanBox | 5400 | 11 | — | 0110-giac-2.js |
| boxText | 5412 | 5 | — | 0110-giac-2.js |
| isName | 5417 | 1 | — | 0110-giac-2.js |
| asUnknown | 5420 | 5 | — | 0110-giac-2.js |
| formUnknown | 5428 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5430 | 9 | — | 0110-giac-2.js |
| formVar | 5440 | 5 | — | 0110-giac-2.js |
| formValue | 5445 | 10 | — | 0110-giac-2.js |
| eqNames | 5456 | 4 | — | 0110-giac-2.js |
| countEq | 5460 | 1 | — | 0110-giac-2.js |
| formProblems | 5462 | 36 | — | 0110-giac-2.js |
| formMissing | 5499 | 9 | — | 0110-giac-2.js |
| openForm | 5509 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5630 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5692 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5716 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5766 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5770 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5805 | 7 | — | 0110-giac-2.js |
| showCellPos | 5812 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5817 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5845 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5855 | 1 | — | 0110-giac-2.js |
| buildEquations | 5856 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5890 | 2 | — | 0110-giac-2.js |
| removeEquation | 5892 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5903 | 6 | — | 0110-giac-2.js |
| eqSide | 5910 | 5 | — | 0110-giac-2.js |
| solveExpr | 5915 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5929 | 4 | — | 0110-giac-2.js |
| closeForm | 5933 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5945 | 4 | — | 0110-giac-2.js |
| focusBox | 5952 | 8 | editTarget | 0110-giac-2.js |
| formMove | 5961 | 11 | — | 0110-giac-2.js |
| formEnter | 5975 | 17 | — | 0110-giac-2.js |
| formChanged | 5992 | 63 | — | 0110-giac-2.js |
| revealResult | 6059 | 14 | — | 0110-giac-2.js |
| formInsert | 6074 | 17 | — | 0110-giac-2.js |
| formCalculate | 6091 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6116 | 8 | — | 0110-giac-2.js |
| formRestore | 6124 | 8 | — | 0110-giac-2.js |
| formRemember | 6133 | 19 | — | 0110-giac-2.js |
| keepDraft | 6155 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6160 | 5 | — | 0110-giac-2.js |
| formStep | 6166 | 14 | — | 0110-giac-2.js |
| formClear | 6180 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6191 | 23 | — | 0110-giac-2.js |
| matrixCells | 6215 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6225 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6238 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6255 | 6 | — | 0110-giac-2.js |
| pasteValue | 6263 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6271 | 10 | — | 0110-giac-2.js |
| pastedValues | 6282 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6293 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6348 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6356 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6382 | 27 | — | 0110-giac-2.js |
| parseBlock | 6409 | 17 | — | 0110-giac-2.js |
| formPaste | 6426 | 42 | — | 0110-giac-2.js |
| splitTop | 6470 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6481 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6524 | 8 | — | 0110-giac-2.js |
| hasX | 6538 | 1 | — | 0110-giac-2.js |
| hasVar | 6539 | 1 | — | 0110-giac-2.js |
| r6 | 6540 | 1 | — | 0110-giac-2.js |
| eqVars | 6541 | 4 | — | 0110-giac-2.js |
| formGraphable | 6545 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6565 | 11 | — | 0110-giac-2.js |
| around | 6576 | 1 | — | 0110-giac-2.js |
| pairText | 6577 | 1 | — | 0110-giac-2.js |
| formGraph | 6578 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6662 | 11 | — | 0120-giac-3.js |
| plotSystem | 6674 | 15 | — | 0120-giac-3.js |
| matrixRows | 6700 | 15 | — | 0120-giac-3.js |
| graphRoute | 6715 | 32 | — | 0120-giac-3.js |
| graphOf | 6747 | 23 | — | 0120-giac-3.js |
| graphLabel | 6771 | 2 | — | 0120-giac-3.js |
| plottable | 6778 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6787 | 1 | — | 0120-giac-3.js |
| beforeClose | 6789 | 4 | — | 0120-giac-3.js |
| selectBox | 6795 | 17 | — | 0120-giac-3.js |
| firstPart | 6814 | 5 | — | 0120-giac-3.js |
| lineRefs | 6826 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6827 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6849 | 16 | — | 0120-giac-3.js |
| insertText | 6868 | 7 | — | 0120-giac-3.js |
| wrapValue | 6875 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6889 | 7 | — | 0120-giac-3.js |
| roundHowText | 6897 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6903 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6928 | 4 | — | 0120-giac-3.js |
| halfUlp | 6933 | 5 | — | 0120-giac-3.js |
| applyUnc | 6940 | 9 | — | 0120-giac-3.js |
| settlePM | 6953 | 1 | — | 0120-giac-3.js |
| settleUnc | 6958 | 14 | — | 0120-giac-3.js |
| pmRight | 6990 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 6991 | 1 | — | 0120-giac-3.js |
| lossKind | 6992 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7007 | 1 | — | 0120-giac-3.js |
| lossFound | 7010 | 17 | — | 0120-giac-3.js |
| settleLoss | 7029 | 31 | — | 0120-giac-3.js |
| lossPreview | 7062 | 6 | — | 0120-giac-3.js |
| decParts | 7069 | 6 | — | 0120-giac-3.js |
| sigDigits | 7076 | 1 | — | 0120-giac-3.js |
| roundSig | 7078 | 12 | — | 0120-giac-3.js |
| decAgree | 7091 | 7 | — | 0120-giac-3.js |
| curPrecision | 7099 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7103 | 1 | — | 0120-giac-3.js |
| ansBack | 7119 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7133 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7135 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7139 | 5 | — | 0120-giac-3.js |
| refApprox | 7145 | 10 | — | 0120-giac-3.js |
| refineRefs | 7159 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7190 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7202 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7208 | 4 | — | 0120-giac-3.js |
| insertResult | 7213 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7247 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7256 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7258 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7264 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7265 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7273 | 1 | — | 0120-giac-3.js |
| renderHistory | 7281 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7320 | 4 | — | 0120-giac-3.js |
| drawOlder | 7324 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7339 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7343 | 12 | — | 0120-giac-3.js |
| historyItem | 7356 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7410 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7436 | 16 | — | 0120-giac-3.js |
| oneItems | 7457 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7458 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7459 | 11 | — | 0120-giac-3.js |
| oneLines | 7470 | 14 | — | 0120-giac-3.js |
| edgeFade | 7486 | 6 | — | 0120-giac-3.js |
| fadeSel | 7496 | 1 | — | 0120-giac-3.js |
| fadesIn | 7497 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7510 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7519 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7545 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7596 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7597 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7605 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7637 | 89 | — | 0120-giac-3.js |
| functionOfX | 7729 | 8 | — | 0120-giac-3.js |
| outerParens | 7738 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7757 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7816 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7826 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7836 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7849 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7853 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7865 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7876 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7879 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7899 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7905 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7906 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7913 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7940 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 7960 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8070 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8112 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8301 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8366 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8398 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8418 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9530 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9542 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9565 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9568 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9572 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9589 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9590 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9602 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9613 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9675 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9714 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9827 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9869 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9876 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9877 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9890 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9891 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9892 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9898 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9924 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9932 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 9998 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10040 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10049 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10058 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10067 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10077 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10091 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10107 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10112 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10124 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10125 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10126 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10127 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10131 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10134 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10142 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10143 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10155 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10156 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10158 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10186 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10201 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10202 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10212 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10225 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10259 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10271 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10363 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10372 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10389 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10398 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10419 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10425 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10446 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10452 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10462 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10477 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10509 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10514 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10551 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10564 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10608 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10675 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10683 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10703 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10708 | 14 | — | 0160-examples.js |
| runStarter | 10722 | 6 | nextOpts | 0160-examples.js |
| useExample | 10870 | 5 | — | 0160-examples.js |
| openExamples | 10875 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10909 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10944 | 7 | — | 0170-catalogs.js |
| catName | 10988 | 1 | — | 0170-catalogs.js |
| openCatalog | 11123 | 73 | — | 0170-catalogs.js |
| catalogRow | 11196 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11229 | 11 | — | 0170-catalogs.js |
| useItem | 11240 | 5 | — | 0170-catalogs.js |
| unitText | 11282 | 5 | — | 0170-catalogs.js |
| loadSugData | 11287 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11294 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11322 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11333 | 15 | — | 0170-catalogs.js |
| unitsIn | 11350 | 14 | — | 0170-catalogs.js |
| unitNote | 11364 | 1 | — | 0170-catalogs.js |
| conversionChips | 11366 | 13 | — | 0170-catalogs.js |
| nameChips | 11381 | 38 | — | 0170-catalogs.js |
| unitCategory | 11420 | 4 | — | 0170-catalogs.js |
| showSuggest | 11424 | 11 | — | 0170-catalogs.js |
| applySuggest | 11436 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11456 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11496 | 62 | — | 0170-catalogs.js |
| argContext | 11563 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11581 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11616 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11644 | 1 | — | 0180-plot.js |
| topParts | 11646 | 12 | — | 0180-plot.js |
| topEquals | 11659 | 9 | — | 0180-plot.js |
| lineItems | 11670 | 28 | — | 0180-plot.js |
| equal2dKey | 11702 | 1 | — | 0180-plot.js |
| equal2dFor | 11703 | 9 | — | 0180-plot.js |
| plotItems | 11712 | 7 | — | 0180-plot.js |
| boxKind | 11720 | 1 | — | 0180-plot.js |
| tRange | 11722 | 1 | — | 0180-plot.js |
| sampleCurve | 11724 | 27 | — | 0180-plot.js |
| marchCells | 11753 | 48 | — | 0180-plot.js |
| gridAxis | 11801 | 1 | — | 0180-plot.js |
| computeImplicit | 11803 | 45 | — | 0180-plot.js |
| implicitWindow | 11849 | 8 | — | 0180-plot.js |
| shownExpr | 11860 | 1 | — | 0180-plot.js |
| setItems | 11861 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11898 | 1 | — | 0190-sliders.js |
| sliderLetters | 11900 | 13 | — | 0190-sliders.js |
| withSliders | 11914 | 4 | — | 0190-sliders.js |
| sliderOf | 11921 | 9 | — | 0190-sliders.js |
| sliderSet | 11930 | 5 | — | 0190-sliders.js |
| sliderNum | 11936 | 5 | — | 0190-sliders.js |
| sliderValues | 11941 | 5 | — | 0190-sliders.js |
| sliderShown | 11946 | 1 | — | 0190-sliders.js |
| sliderBox | 11949 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12075 | 22 | — | 0190-sliders.js |
| sliderGif | 12099 | 39 | — | 0190-sliders.js |
| frameWithBand | 12139 | 12 | — | 0190-sliders.js |
| closedCurve | 12153 | 6 | — | 0190-sliders.js |
| selfCrossings | 12165 | 35 | — | 0190-sliders.js |
| crossesItself | 12200 | 38 | — | 0190-sliders.js |
| overlapShare | 12241 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12277 | 1 | — | 0190-sliders.js |
| curveValue | 12278 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12292 | 23 | — | 0190-sliders.js |
| computeCurves | 12315 | 9 | — | 0190-sliders.js |
| curvesBox | 12325 | 8 | — | 0190-sliders.js |
| drawCurves | 12333 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12353 | 10 | — | 0190-sliders.js |
| openPlot | 12363 | 174 | — | 0190-sliders.js |
| openPlotWith | 12545 | 30 | — | 0190-sliders.js |
| numValue | 12579 | 4 | — | 0190-sliders.js |
| exactText | 12584 | 5 | — | 0190-sliders.js |
| applyPending | 12590 | 35 | — | 0190-sliders.js |
| compute | 12625 | 84 | — | 0190-sliders.js |
| autoView | 12709 | 50 | — | 0190-sliders.js |
| ctlRoom | 12760 | 4 | — | 0190-sliders.js |
| withoutRoom | 12765 | 5 | — | 0190-sliders.js |
| gifRoom | 12771 | 5 | — | 0190-sliders.js |
| niceStep | 12776 | 6 | — | 0190-sliders.js |
| engineNum | 12783 | 3 | — | 0190-sliders.js |
| fmt | 12787 | 7 | — | 0190-sliders.js |
| gridValues | 12796 | 8 | — | 0190-sliders.js |
| viewOk | 12805 | 4 | — | 0190-sliders.js |
| draw | 12809 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12920 | 27 | — | 0190-sliders.js |
| shortValue | 12949 | 10 | — | 0190-sliders.js |
| zoom | 12959 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 12990 | 134 | — | 0190-sliders.js |
| showPoint | 13124 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13150 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13196 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13197 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13202 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13218 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13222 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13223 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13238 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13264 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13271 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13286 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13327 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13331 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13332 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13334 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13343 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13354 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13365 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13376 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13400 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13413 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13434 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13448 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13467 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13485 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13487 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13500 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13527 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13529 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13534 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13547 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13557 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13576 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13599 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13605 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13612 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13631 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13657 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13669 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13682 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13689 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13690 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13692 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13693 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13699 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13716 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13743 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13810 | 56 | — | 0230-area.js |
| syncAreaBox | 13867 | 8 | — | 0230-area.js |
| setAreaOpen | 13877 | 11 | — | 0230-area.js |
| revToggled | 13890 | 11 | — | 0230-area.js |
| revFailed | 13909 | 6 | — | 0230-area.js |
| revLit | 13915 | 1 | — | 0230-area.js |
| revTo3d | 13916 | 25 | — | 0230-area.js |
| revHint | 13943 | 5 | — | 0230-area.js |
| revReady | 13950 | 7 | — | 0230-area.js |
| buildShapes | 13961 | 27 | — | 0230-area.js |
| buildShapes2d | 13988 | 1 | — | 0230-area.js |
| drawShape2d | 13991 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14002 | 19 | — | 0230-area.js |
| areaG | 14021 | 1 | — | 0230-area.js |
| areaTyped | 14025 | 1 | — | 0230-area.js |
| areaPairChanged | 14026 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14093 | 16 | — | 0230-area.js |
| findCrossings | 14111 | 32 | — | 0230-area.js |
| niceNumber | 14145 | 14 | — | 0230-area.js |
| short | 14159 | 1 | — | 0230-area.js |
| numberPart | 14161 | 4 | — | 0230-area.js |
| splitRoots | 14166 | 8 | — | 0230-area.js |
| computeArea | 14177 | 9 | — | 0230-area.js |
| areaKey | 14187 | 4 | — | 0230-area.js |
| showAreaMode | 14191 | 7 | — | 0230-area.js |
| setAreaMode | 14198 | 11 | — | 0230-area.js |
| revealArea | 14210 | 9 | — | 0230-area.js |
| computeAreaOnly | 14220 | 72 | — | 0230-area.js |
| numberPartVec | 14292 | 1 | — | 0230-area.js |
| seriesY | 14295 | 11 | — | 0230-area.js |
| drawArea | 14306 | 88 | — | 0230-area.js |
| fmtK | 14395 | 5 | — | 0230-area.js |
| revState | 14401 | 4 | — | 0230-area.js |
| revUndoable | 14405 | 12 | — | 0230-area.js |
| revRestore | 14417 | 7 | — | 0230-area.js |
| revOpen | 14425 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14444 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14445 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14447 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14450 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14459 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14462 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14474 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14508 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14515 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14523 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14543 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14553 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14557 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14612 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14614 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14752 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14779 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14858 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15000 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15032 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15045 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15061 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15062 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15064 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15076 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15089 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15096 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15100 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15111 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15317 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15334 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15500 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15518 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15521 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15545 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15565 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15572 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15597 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15610 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15676 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15789 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15824 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15837 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15866 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15888 | 1 | — | 0260-volume.js |
| shapeTo3d | 15890 | 7 | — | 0260-volume.js |
| buildVolume3d | 15897 | 141 | — | 0260-volume.js |
| volumeAuto | 16040 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16052 | 5 | — | 0260-volume.js |
| drawSphere | 16059 | 25 | — | 0260-volume.js |
| clearVolume | 16085 | 8 | — | 0260-volume.js |
| setVolumeShade | 16095 | 14 | — | 0260-volume.js |
| solidNow | 16117 | 7 | — | 0260-volume.js |
| showSolidValues | 16124 | 17 | — | 0260-volume.js |
| solidRefresh | 16142 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16147 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16154 | 30 | — | 0260-volume.js |
| volumeSetup | 16185 | 10 | — | 0260-volume.js |
| realRegion | 16205 | 9 | — | 0260-volume.js |
| findRealRegion | 16214 | 58 | — | 0260-volume.js |
| signChanges | 16273 | 9 | — | 0260-volume.js |
| polar | 16282 | 1 | — | 0260-volume.js |
| regionExpr | 16285 | 6 | — | 0260-volume.js |
| regionNumeric | 16293 | 10 | — | 0260-volume.js |
| regionDigits | 16304 | 1 | — | 0260-volume.js |
| regionExact | 16310 | 1 | — | 0260-volume.js |
| regionIntegral | 16313 | 9 | — | 0260-volume.js |
| aboutValue | 16323 | 1 | — | 0260-volume.js |
| computeVolume | 16326 | 32 | — | 0260-volume.js |
| encOffer | 16361 | 9 | — | 0260-volume.js |
| computeSurface | 16372 | 64 | — | 0260-volume.js |
| encD | 16459 | 1 | — | 0260-volume.js |
| encGrid | 16461 | 5 | — | 0260-volume.js |
| encParts | 16467 | 22 | — | 0260-volume.js |
| encEdge | 16491 | 14 | — | 0260-volume.js |
| nearSimples | 16506 | 12 | — | 0260-volume.js |
| nearSimple | 16518 | 1 | — | 0260-volume.js |
| shiftSq | 16520 | 1 | — | 0260-volume.js |
| encValues | 16522 | 1 | — | 0260-volume.js |
| encRound | 16524 | 39 | — | 0260-volume.js |
| encRect | 16565 | 33 | — | 0260-volume.js |
| encSum | 16600 | 28 | — | 0260-volume.js |
| encNumeric | 16630 | 6 | — | 0260-volume.js |
| encText | 16637 | 12 | — | 0260-volume.js |
| encExpr | 16651 | 13 | — | 0260-volume.js |
| encIntegral | 16666 | 20 | — | 0260-volume.js |
| encRegion | 16689 | 34 | — | 0260-volume.js |
| computeEnclosed | 16724 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16813 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16814 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16828 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16845 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16847 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16946 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17018 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17035 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17035 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17037 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17044 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17059 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17067 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17073 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17107 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17117 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17128 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17212 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17218 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17236 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17309 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17311 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17320 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17345 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17376 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17442 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17462 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17475 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17486 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17487 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17493 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17543 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17544 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17550 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17574 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17583 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17614 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17621 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17624 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17631 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17649 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17653 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17668 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17673 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17674 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17849 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17862 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17912 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17920 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17936 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 17970 | 16 | — | 0290-3d-plot-1.js |
| realHost | 17988 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 17989 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 17996 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18002 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18014 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18019 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18034 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18053 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18074 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18124 | 10 | — | 0290-3d-plot-1.js |
| labText | 18135 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18138 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18139 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18150 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18165 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18170 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18189 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18204 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18233 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18235 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18237 | 1 | — | 0290-3d-plot-1.js |
| digits | 18239 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18249 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18253 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18260 | 29 | — | 0290-3d-plot-1.js |
| digText | 18290 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18299 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18301 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18303 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18307 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18319 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18399 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18408 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18424 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18431 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18595 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18622 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18651 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18672 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18684 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18697 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18710 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18770 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18773 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18802 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18880 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18911 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 18953 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 18999 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19006 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19012 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19021 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19026 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19032 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19033 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19034 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19038 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19039 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19040 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19048 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19100 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19124 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19181 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19211 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19242 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19266 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19273 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19328 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19335 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19546 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19565 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19608 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19611 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19612 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19614 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19618 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19624 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19739 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19787 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19807 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19942 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 19955 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20012 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20133 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20298 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20341 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20541 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20562 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20564 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20575 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20594 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20625 | 1 | — | 0310-3d-plot-3.js |
| pp | 20627 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20630 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20637 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20647 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20654 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20692 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20732 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20740 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20747 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20777 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20779 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20786 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20803 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20817 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20892 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21007 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21077 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21106 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21159 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21184 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21243 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21255 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21507 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21511 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22294 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22307 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22328 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22359 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22579 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22580 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22582 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22591 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22592 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22594 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22597 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22598 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22604 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22615 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22616 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22629 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22662 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22674 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22694 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22717 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22741 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22762 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22777 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22797 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22822 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22832 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22855 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22884 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23405 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23411 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23413 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23430 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23488 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23491 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23503 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23696 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23699 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23702 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23703 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23704 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23730 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23737 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23749 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23758 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23778 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23801 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23807 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23811 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23830 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23868 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23912 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23946 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 23948 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 23949 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 23955 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 23957 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 23969 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 23982 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 23994 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24005 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24024 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24037 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24059 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24066 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24078 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24083 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24128 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24156 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24171 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24208 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24276 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24485 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24506 | 14 | — | 0380-user-definitions.js |
| noteNames | 24521 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24533 | 20 | — | 0380-user-definitions.js |
| openDefs | 24553 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24702 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24710 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24728 | 9 | — | 0390-exchange-rates.js |
| openRates | 24737 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24771 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24778 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24789 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24799 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24834 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24849 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24860 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24871 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24881 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24917 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24930 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24937 | 12 | — | 0400-history-search-selection.js |
| selMore | 24949 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 24979 | 5 | — | 0400-history-search-selection.js |
| copySelected | 24984 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 24995 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 24999 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25012 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25017 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25042 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25067 | 12 | — | 0410-memory-keys.js |
| showMemory | 25079 | 4 | — | 0410-memory-keys.js |
| memOp | 25083 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25130 | 6 | — | 0420-what-is-new.js |
| NEWS | 25139 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 25151 | 5 | — | 0420-what-is-new.js |
| closeNews | 25158 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25159 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25194 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25217 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25218 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25221 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25232 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25234 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25263 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25273 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25278 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25287 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25337 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25339 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25355 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25364 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25372 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25384 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25399 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25406 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25422 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25425 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25431 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25440 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25450 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25461 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25484 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25505 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25506 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25520 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25526 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25532 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25547 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25647 | 8 | — | 0440-everyday-calculations.js |
| boxNum | 25667 | 3 | — | 0440-everyday-calculations.js |
| decOf | 25675 | 3 | — | 0440-everyday-calculations.js |
| decAlign | 25678 | 1 | — | 0440-everyday-calculations.js |
| decAdd | 25679 | 1 | — | 0440-everyday-calculations.js |
| decMul | 25680 | 1 | — | 0440-everyday-calculations.js |
| decNeg | 25681 | 1 | — | 0440-everyday-calculations.js |
| decCmp | 25682 | 1 | — | 0440-everyday-calculations.js |
| decDivText | 25685 | 7 | — | 0440-everyday-calculations.js |
| decText | 25694 | 6 | — | 0440-everyday-calculations.js |
| decShown | 25700 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25705 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25706 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25707 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25716 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25721 | 9 | — | 0440-everyday-calculations.js |
| plainNum | 25731 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25738 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25762 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25765 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25782 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25805 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25806 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25811 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25814 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25817 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25821 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25832 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25851 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26066 | 15 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26082 | 17 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26108 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26109 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26113 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26125 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26139 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26201 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26230 | 66 | — | 0440-everyday-calculations.js |
| splitExact | 26304 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26317 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26350 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26413 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26415 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26451 | 4 | — | 0440-everyday-calculations.js |
| priceAuto | 26458 | 1 | — | 0440-everyday-calculations.js |
| money | 26460 | 1 | — | 0440-everyday-calculations.js |
| signed | 26461 | 1 | — | 0440-everyday-calculations.js |
| shares | 26462 | 1 | — | 0440-everyday-calculations.js |
| floorMoneyE | 26464 | 1 | — | 0440-everyday-calculations.js |
| floorMoney | 26465 | 1 | — | 0440-everyday-calculations.js |
| feeOf | 26467 | 8 | — | 0440-everyday-calculations.js |
| countExact | 26479 | 6 | — | 0440-everyday-calculations.js |
| shareCount | 26485 | 1 | — | 0440-everyday-calculations.js |
| countRatio | 26488 | 1 | — | 0440-everyday-calculations.js |
| countMsg | 26489 | 1 | — | 0440-everyday-calculations.js |
| openPnlTool | 26493 | 52 | — | 0440-everyday-calculations.js |
| buyLine | 26547 | 9 | — | 0440-everyday-calculations.js |
| buyLines | 26556 | 9 | — | 0440-everyday-calculations.js |
| openAvgCostTool | 26566 | 84 | — | 0440-everyday-calculations.js |
| openMarginTool | 26656 | 66 | — | 0440-everyday-calculations.js |
| openPosSizeTool | 26724 | 41 | — | 0440-everyday-calculations.js |
| openYieldTool | 26767 | 68 | — | 0440-everyday-calculations.js |
| openCarryTool | 26836 | 33 | — | 0440-everyday-calculations.js |
| fxRate | 26873 | 6 | — | 0440-everyday-calculations.js |
| openFxStockTool | 26879 | 50 | — | 0440-everyday-calculations.js |
| eraOf | 26933 | 4 | — | 0440-everyday-calculations.js |
| isToday | 26940 | 1 | — | 0440-everyday-calculations.js |
| parseDate | 26942 | 20 | — | 0440-everyday-calculations.js |
| dayNum | 26962 | 1 | — | 0440-everyday-calculations.js |
| fromDay | 26963 | 1 | — | 0440-everyday-calculations.js |
| WEEK | 26964 | 1 | — | 0440-everyday-calculations.js |
| dateText | 26966 | 1 | — | 0440-everyday-calculations.js |
| dateIn | 26969 | 1 | — | 0440-everyday-calculations.js |
| openDateTool | 26970 | 45 | — | 0440-everyday-calculations.js |
| parseHM | 27016 | 15 | — | 0440-everyday-calculations.js |
| hmText | 27031 | 1 | — | 0440-everyday-calculations.js |
| ampm12 | 27035 | 5 | — | 0440-everyday-calculations.js |
| ampm12Ask | 27041 | 6 | — | 0440-everyday-calculations.js |
| openTimeTool | 27047 | 38 | — | 0440-everyday-calculations.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27093 | 1 | — | 0450-conversion.js |
| fuelFrom | 27094 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27097 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27116 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27118 | 5 | — | 0460-statistics-1.js |
| statNum | 27124 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27139 | 5 | — | 0460-statistics-1.js |
| statVal | 27146 | 9 | — | 0460-statistics-1.js |
| statPlain | 27160 | 14 | — | 0460-statistics-1.js |
| statTextTo | 27179 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27191 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27202 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27216 | 14 | — | 0460-statistics-1.js |
| statMedian | 27230 | 1 | — | 0460-statistics-1.js |
| statSum | 27234 | 5 | — | 0460-statistics-1.js |
| statOne | 27240 | 17 | — | 0460-statistics-1.js |
| allSame | 27260 | 1 | — | 0460-statistics-1.js |
| statLine | 27263 | 17 | — | 0460-statistics-1.js |
| statR2 | 27282 | 10 | — | 0460-statistics-1.js |
| statModels | 27293 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27412 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27422 | 14 | — | 0460-statistics-1.js |
| slipKey | 27464 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27466 | 155 | — | 0460-statistics-1.js |
| importDecode | 27636 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27653 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27674 | 7 | — | 0460-statistics-1.js |
| importParse | 27682 | 33 | — | 0460-statistics-1.js |
| importFailText | 27715 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27726 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27741 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27816 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27841 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27847 | 2 | — | 0460-statistics-1.js |
| noteWord | 27850 | 1 | — | 0460-statistics-1.js |
| noteUses | 27852 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27861 | 643 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28509 | 9 | — | 0460-statistics-1.js |
| DISTS | 28519 | 7 | — | 0460-statistics-1.js |
| distCheck | 28528 | 7 | — | 0460-statistics-1.js |
| distPdf | 28536 | 14 | — | 0460-statistics-1.js |
| distMoments | 28551 | 7 | — | 0470-statistics-2.js |
| distRange | 28558 | 8 | — | 0470-statistics-2.js |
| distExpr | 28569 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28586 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28629 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28657 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28673 | 8 | — | 0470-statistics-2.js |
| tickNum | 28681 | 1 | — | 0470-statistics-2.js |
| binStep | 28685 | 10 | — | 0470-statistics-2.js |
| statPoly | 28696 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28717 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28719 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28720 | 681 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29401 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29764 | 1 | — | 0480-tools-1.js |
| toolMatches | 29765 | 6 | — | 0480-tools-1.js |
| toolTexts | 29776 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29789 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29798 | 4 | — | 0480-tools-1.js |
| toolMoment | 29807 | 1 | — | 0480-tools-1.js |
| toolCopy | 29808 | 1 | — | 0480-tools-1.js |
| toolKeep | 29809 | 1 | — | 0480-tools-1.js |
| toolMemo | 29811 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29812 | 1 | — | 0480-tools-1.js |
| itApi | 29813 | 8 | — | 0480-tools-1.js |
| loadCAD | 29822 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29828 | 4 | — | 0480-tools-1.js |
| cadApi | 29832 | 12 | — | 0480-tools-1.js |
| openCAD | 29844 | 4 | — | 0480-tools-1.js |
| pickCad | 29850 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29875 | 8 | — | 0480-tools-1.js |
| cadArrived | 29883 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 29910 | 1 | — | 0480-tools-1.js |
| loadAR0 | 29913 | 4 | — | 0480-tools-1.js |
| arApi | 29919 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 29926 | 3 | — | 0480-tools-1.js |
| loadTech | 29932 | 4 | — | 0480-tools-1.js |
| jsonOf | 29936 | 1 | — | 0480-tools-1.js |
| techApi | 29937 | 23 | — | 0480-tools-1.js |
| openTech | 29960 | 3 | — | 0480-tools-1.js |
| addToolLine | 29965 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 29976 | 1 | — | 0480-tools-1.js |
| itKindOf | 29981 | 10 | — | 0480-tools-1.js |
| itWork | 29991 | 4 | — | 0480-tools-1.js |
| itPreview | 29996 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30004 | 6 | — | 0480-tools-1.js |
| updateItBand | 30013 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30029 | 3 | — | 0480-tools-1.js |
| useTool | 30032 | 11 | — | 0480-tools-1.js |
| toolRow | 30043 | 5 | — | 0480-tools-1.js |
| openTools | 30048 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30091 | 2 | — | 0480-tools-1.js |
| PV | 30094 | 23 | — | 0480-tools-1.js |
| PHYS | 30119 | 144 | — | 0480-tools-1.js |
| sigDigits | 30264 | 8 | — | 0480-tools-1.js |
| sigRound | 30274 | 13 | — | 0480-tools-1.js |
| unitShow | 30288 | 1 | — | 0480-tools-1.js |
| supNum | 30289 | 1 | — | 0480-tools-1.js |
| unitDim | 30292 | 8 | — | 0480-tools-1.js |
| physValue | 30302 | 11 | — | 0480-tools-1.js |
| physParse | 30314 | 6 | — | 0480-tools-1.js |
| physSolve | 30321 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30361 | 185 | — | 0480-tools-1.js |
| PR_UNITS | 30554 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30555 | 1 | — | 0480-tools-1.js |
| prRng | 30558 | 5 | — | 0480-tools-1.js |
| prGcd | 30563 | 1 | — | 0480-tools-1.js |
| prQ | 30564 | 1 | — | 0480-tools-1.js |
| prQtext | 30565 | 1 | — | 0480-tools-1.js |
| prPoly | 30568 | 9 | — | 0480-tools-1.js |
| prMake | 30578 | 75 | — | 0480-tools-1.js |
| prSteps | 30654 | 1 | — | 0480-tools-1.js |
| prAsk | 30655 | 6 | — | 0480-tools-1.js |
| prAnswer | 30662 | 8 | — | 0480-tools-1.js |
| prParts | 30671 | 7 | — | 0480-tools-1.js |
| prJudge | 30679 | 23 | — | 0480-tools-1.js |
| prHint | 30703 | 11 | — | 0480-tools-1.js |
| prRedo | 30714 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30715 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30716 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30720 | 2 | — | 0480-tools-1.js |
| prIsIT | 30722 | 1 | — | 0480-tools-1.js |
| prSub | 30723 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30724 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30725 | 76 | — | 0480-tools-1.js |
| prAskIT | 30801 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30827 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30839 | 18 | — | 0480-tools-1.js |
| prHintIT | 30858 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 30886 | 32 | — | 0480-tools-1.js |
| itGoName | 31034 | 6 | — | 0490-tools-2.js |
| itGo | 31040 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31045 | 23 | — | 0490-tools-2.js |
| openITIndex | 31068 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31082 | 13 | — | 0490-tools-2.js |
| prPrint | 31095 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31105 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31215 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31299 | 1 | — | 0490-tools-2.js |
| cardOf | 31308 | 1 | — | 0490-tools-2.js |
| levelName | 31309 | 1 | — | 0490-tools-2.js |
| openLearn | 31310 | 29 | — | 0490-tools-2.js |
| cardGraph | 31340 | 34 | — | 0490-tools-2.js |
| cardExample | 31375 | 18 | — | 0490-tools-2.js |
| cardSection | 31393 | 1 | — | 0490-tools-2.js |
| openCard | 31395 | 34 | — | 0490-tools-2.js |
| autoArgs | 31430 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31440 | 27 | — | 0490-tools-2.js |
| keyWhere | 31471 | 8 | — | 0490-tools-2.js |
| howShown | 31479 | 1 | — | 0490-tools-2.js |
| howGo | 31480 | 1 | — | 0490-tools-2.js |
| howRow | 31481 | 9 | — | 0490-tools-2.js |
| cardForLine | 31491 | 24 | — | 0490-tools-2.js |
| cardKeys | 31516 | 1 | — | 0490-tools-2.js |
| cardHow | 31521 | 7 | — | 0490-tools-2.js |
| lsE | 31529 | 1 | — | 0490-tools-2.js |
| lsS | 31530 | 1 | — | 0490-tools-2.js |
| lessonFill | 31541 | 10 | — | 0490-tools-2.js |
| prHow | 31552 | 1 | — | 0490-tools-2.js |
| unitSheet | 31555 | 10 | — | 0490-tools-2.js |
| newestLine | 31568 | 1 | — | 0490-tools-2.js |
| openToolId | 31569 | 1 | — | 0490-tools-2.js |
| open3dTry | 31570 | 7 | — | 0490-tools-2.js |
| needLine | 31577 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31578 | 36 | — | 0490-tools-2.js |
| openAppCard | 31614 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31633 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31638 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31646 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31658 | 8 | — | 0500-lists.js |
| openLists | 31666 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31676 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31729 | 2 | — | 0510-result-actions.js |
| copyActs | 31731 | 1 | — | 0510-result-actions.js |
| valueSheet | 31732 | 6 | — | 0510-result-actions.js |
| resultSheet | 31740 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31754 | 7 | — | 0510-result-actions.js |
| keepResult | 31766 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 31923 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32121 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32154 | 10 | — | 0520-settings.js |
| fitBar | 32168 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32179 | 10 | — | 0520-settings.js |
| precisionSheet | 32190 | 14 | — | 0520-settings.js |
| cycle | 32204 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32230 | 5 | — | 0530-about.js |
| shareApp | 32236 | 6 | — | 0530-about.js |
| sendFeedback | 32244 | 9 | — | 0530-about.js |
| openAbout | 32253 | 51 | — | 0530-about.js |
| loadLicenses | 32305 | 10 | — | 0530-about.js |
| openLicenses | 32315 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32348 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32385 | 5 | — | 0540-pro.js |
| openTerms | 32393 | 1 | — | 0540-pro.js |
| cautionLine | 32399 | 4 | — | 0540-pro.js |
| joinSentences | 32404 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32409 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32421 | 1 | — | 0540-pro.js |
| PRO_LINE | 32423 | 24 | — | 0540-pro.js |
| PRO_INFO | 32448 | 32 | — | 0540-pro.js |
| proFeatures | 32484 | 7 | — | 0540-pro.js |
| proIco | 32514 | 6 | — | 0540-pro.js |
| freeFeatures | 32521 | 6 | — | 0540-pro.js |
| openPro | 32527 | 7 | — | 0540-pro.js |
| proStrip | 32538 | 18 | — | 0540-pro.js |
| fillPro | 32556 | 78 | — | 0540-pro.js |
| buyPro | 32634 | 4 | — | 0540-pro.js |
| restorePro | 32638 | 5 | — | 0540-pro.js |
| proChanged | 32644 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32660 | 30 | — | 0550-export.js |
| plainNumber | 32691 | 5 | — | 0550-export.js |
| clearHistImport | 32704 | 4 | histImport | 0550-export.js |
| importHistory | 32708 | 6 | histImport | 0550-export.js |
| fitFormOk | 32728 | 1 | — | 0550-export.js |
| histArith | 32729 | 15 | — | 0550-export.js |
| histValueOk | 32744 | 1 | — | 0550-export.js |
| histDec | 32752 | 1 | — | 0550-export.js |
| histKindCell | 32758 | 1 | — | 0550-export.js |
| histSolFits | 32764 | 7 | — | 0550-export.js |
| histValueFits | 32774 | 13 | — | 0550-export.js |
| histToolFromFile | 32791 | 15 | — | 0550-export.js |
| histKeyExpr | 32807 | 1 | — | 0550-export.js |
| histFromComma | 32809 | 7 | — | 0550-export.js |
| histFromFile | 32820 | 6 | — | 0550-export.js |
| histExprFromFile | 32829 | 4 | — | 0550-export.js |
| histMinute | 32835 | 1 | — | 0550-export.js |
| histFileSame | 32848 | 21 | — | 0550-export.js |
| histAnswerKey | 32872 | 6 | — | 0550-export.js |
| histSameLine | 32878 | 7 | — | 0550-export.js |
| renumberRead | 32889 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 32902 | 6 | — | 0550-export.js |
| parseHistoryFile | 32909 | 66 | — | 0550-export.js |
| histCsvKey | 32982 | 1 | — | 0550-export.js |
| readHistoryFile | 32991 | 66 | histPinned | 0550-export.js |
| historyFileText | 33061 | 1 | — | 0550-export.js |
| exportHistory | 33064 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33095 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33100 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33108 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33118 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33124 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33133 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33151 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33181 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33204 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33211 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33246 | 7 | — | 0570-back-pause.js |
| resetKeys | 33257 | 14 | — | 0570-back-pause.js |
| resetSheet | 33271 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33296 | 12 | — | 0570-back-pause.js |
| undoReady | 33310 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33314 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33316 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33319 | 7 | — | 0570-back-pause.js |
| resetAll | 33326 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33356 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33362 | 10 | — | 0570-back-pause.js |
| resetUndo | 33372 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33432 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33441 | 9 | — | 0570-back-pause.js |
| plainObj | 33450 | 1 | — | 0570-back-pause.js |
| nameOk | 33452 | 1 | — | 0570-back-pause.js |
| textOk | 33453 | 1 | — | 0570-back-pause.js |
| defVarOk | 33454 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33455 | 1 | — | 0570-back-pause.js |
| backupValue | 33457 | 38 | — | 0570-back-pause.js |
| backupCheck | 33498 | 45 | — | 0570-back-pause.js |
| utf8Size | 33545 | 10 | — | 0570-back-pause.js |
| megabytes | 33555 | 1 | — | 0570-back-pause.js |
| groupedInt | 33556 | 1 | — | 0570-back-pause.js |
| backupOver | 33558 | 35 | — | 0570-back-pause.js |
| backupData | 33594 | 23 | — | 0570-back-pause.js |
| backupExport | 33617 | 35 | savingWhat | 0570-back-pause.js |
| backupSaved | 33653 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33667 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33685 | 13 | — | 0570-back-pause.js |
| backupArrived | 33699 | 7 | — | 0570-back-pause.js |
| backupSheet | 33707 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33733 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33782 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33783 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33816 | 3 | — | 0580-boot.js |
| activeSkin | 33819 | 1 | — | 0580-boot.js |
| skinFace | 33821 | 6 | — | 0580-boot.js |
| openSettingAt | 33828 | 8 | — | 0580-boot.js |
| openThemes | 33837 | 5 | — | 0580-boot.js |
| closeSkinTip | 33847 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 33848 | 21 | skinTip | 0580-boot.js |
| tellBars | 33872 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 33882 | 7 | — | 0580-boot.js |
| addKeyHint | 33890 | 4 | — | 0580-boot.js |
| syncKeyHints | 33894 | 6 | — | 0580-boot.js |
| fitKeyHints | 33902 | 13 | — | 0580-boot.js |
| applyTheme | 33916 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 33947 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 33971 | 20 | — | 0580-boot.js |
| chooseLanguage | 33994 | 5 | — | 0580-boot.js |
| langAutoLabel | 34000 | 5 | — | 0580-boot.js |
| langAutoNote | 34005 | 1 | — | 0580-boot.js |
| setLanguage | 34006 | 25 | — | 0580-boot.js |
| boot | 34055 | 28 | — | 0580-boot.js |
| startupMark | 34088 | 8 | — | 0580-boot.js |
| startEngine | 34096 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
