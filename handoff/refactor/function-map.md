# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,262、ページの関数の一番上の関数 1,498、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21520 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28787 | 695 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 27925 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22893 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21264 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4686 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25870 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24285 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15120 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32004 | 198 | settings | 0520-settings.js |
| liquidPaint | 20350 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 8112 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openProfileTool | 23512 | 186 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 30442 | 185 | tools | 0480-tools-1.js |
| surfacePaint | 19344 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12363 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17683 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15343 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18440 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20142 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29482 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27530 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24562 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30200 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15906 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14867 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14623 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 12999 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19816 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4154 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10371 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1296 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2244 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26100 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1195 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9843 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1303 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1750 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1985 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24736 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7280 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2209 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24842 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27803 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1300 | 43 | 2 | keepLine, releaseKept |
| histSel | 1276 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1305 | 7 | 2 | liveCell, liveCellOff |
| page | 1585 | 7 | 2 | setPage, settingsChanged |
| sugData | 11256 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 33890 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1276 | 4 | 2 | closeNews, showNews |
| fromBand | 1306 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 443 | 3 | 2 | ansAgain, ansBack |
| committing | 4663 | 3 | 2 | commit, commitWork |
| skinTip | 33955 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 32782 | 1 | 2 | clearHistImport, importHistory |
| S | 596 | 79 | 1 | openSettings |
| NF | 666 | 45 | 1 | applyNumFmt |
| commaMode | 666 | 36 | 1 | applyNumFmt |
| engineReady | 2757 | 11 | 1 | startEngine |
| ansNos | 1211 | 8 | 1 | setAnsNos |
| PRO | 812 | 6 | 1 | proChanged |
| keysFolded | 1794 | 6 | 1 | foldKeys |
| dualKeys | 1750 | 5 | 1 | applyDualKeys |
| histTouching | 1319 | 4 | 1 | histTouchEnd |
| rpnKeys | 1703 | 4 | 1 | buildKeypad |
| digitsSeen | 25372 | 4 | 1 | digitsMark |
| histReveal | 1309 | 3 | 1 | revealHistLine |
| pinch | 1436 | 3 | 1 | bindPinch |
| olderJob | 7280 | 3 | 1 | renderHistory |
| engineName | 32301 | 3 | 1 | startEngine |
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
| askEngine | 12581 | 4 | — | 0190-sliders.js |
| numValue | 12589 | 4 | — | 0190-sliders.js |
| exactText | 12594 | 4 | — | 0190-sliders.js |
| applyPending | 12599 | 35 | — | 0190-sliders.js |
| compute | 12634 | 84 | — | 0190-sliders.js |
| autoView | 12718 | 50 | — | 0190-sliders.js |
| ctlRoom | 12769 | 4 | — | 0190-sliders.js |
| withoutRoom | 12774 | 5 | — | 0190-sliders.js |
| gifRoom | 12780 | 5 | — | 0190-sliders.js |
| niceStep | 12785 | 6 | — | 0190-sliders.js |
| engineNum | 12792 | 3 | — | 0190-sliders.js |
| fmt | 12796 | 7 | — | 0190-sliders.js |
| gridValues | 12805 | 8 | — | 0190-sliders.js |
| viewOk | 12814 | 4 | — | 0190-sliders.js |
| draw | 12818 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12929 | 27 | — | 0190-sliders.js |
| shortValue | 12958 | 10 | — | 0190-sliders.js |
| zoom | 12968 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 12999 | 134 | — | 0190-sliders.js |
| showPoint | 13133 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13159 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13205 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13206 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13211 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13227 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13231 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13232 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13247 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13273 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13280 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13295 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13336 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13340 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13341 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13343 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13352 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13363 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13374 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13385 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13409 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13422 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13443 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13450 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13457 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13476 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13496 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13509 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13536 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13538 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13543 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13556 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13566 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13585 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13608 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13614 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13621 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13640 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13666 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13678 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13691 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13698 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13699 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13701 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13702 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13708 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13725 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13752 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13819 | 56 | — | 0230-area.js |
| syncAreaBox | 13876 | 8 | — | 0230-area.js |
| setAreaOpen | 13886 | 11 | — | 0230-area.js |
| revToggled | 13899 | 11 | — | 0230-area.js |
| revFailed | 13918 | 6 | — | 0230-area.js |
| revLit | 13924 | 1 | — | 0230-area.js |
| revTo3d | 13925 | 25 | — | 0230-area.js |
| revHint | 13952 | 5 | — | 0230-area.js |
| revReady | 13959 | 7 | — | 0230-area.js |
| buildShapes | 13970 | 27 | — | 0230-area.js |
| buildShapes2d | 13997 | 1 | — | 0230-area.js |
| drawShape2d | 14000 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14011 | 19 | — | 0230-area.js |
| areaG | 14030 | 1 | — | 0230-area.js |
| areaTyped | 14034 | 1 | — | 0230-area.js |
| areaPairChanged | 14035 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14102 | 16 | — | 0230-area.js |
| findCrossings | 14120 | 32 | — | 0230-area.js |
| niceNumber | 14154 | 14 | — | 0230-area.js |
| short | 14168 | 1 | — | 0230-area.js |
| numberPart | 14170 | 4 | — | 0230-area.js |
| splitRoots | 14175 | 8 | — | 0230-area.js |
| computeArea | 14186 | 9 | — | 0230-area.js |
| areaKey | 14196 | 4 | — | 0230-area.js |
| showAreaMode | 14200 | 7 | — | 0230-area.js |
| setAreaMode | 14207 | 11 | — | 0230-area.js |
| revealArea | 14219 | 9 | — | 0230-area.js |
| computeAreaOnly | 14229 | 72 | — | 0230-area.js |
| numberPartVec | 14301 | 1 | — | 0230-area.js |
| seriesY | 14304 | 11 | — | 0230-area.js |
| drawArea | 14315 | 88 | — | 0230-area.js |
| fmtK | 14404 | 5 | — | 0230-area.js |
| revState | 14410 | 4 | — | 0230-area.js |
| revUndoable | 14414 | 12 | — | 0230-area.js |
| revRestore | 14426 | 7 | — | 0230-area.js |
| revOpen | 14434 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14453 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14454 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14456 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14459 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14468 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14471 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14483 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14517 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14524 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14532 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14552 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14562 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14566 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14621 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14623 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14761 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14788 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14867 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15009 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15041 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15054 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15070 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15071 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15073 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15085 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15098 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15105 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15109 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15120 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15326 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15343 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15509 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15527 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15530 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15554 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15574 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15581 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15606 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15619 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15685 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15798 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15833 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15846 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15875 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15897 | 1 | — | 0260-volume.js |
| shapeTo3d | 15899 | 7 | — | 0260-volume.js |
| buildVolume3d | 15906 | 141 | — | 0260-volume.js |
| volumeAuto | 16049 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16061 | 5 | — | 0260-volume.js |
| drawSphere | 16068 | 25 | — | 0260-volume.js |
| clearVolume | 16094 | 8 | — | 0260-volume.js |
| setVolumeShade | 16104 | 14 | — | 0260-volume.js |
| solidNow | 16126 | 7 | — | 0260-volume.js |
| showSolidValues | 16133 | 17 | — | 0260-volume.js |
| solidRefresh | 16151 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16156 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16163 | 30 | — | 0260-volume.js |
| volumeSetup | 16194 | 10 | — | 0260-volume.js |
| realRegion | 16214 | 9 | — | 0260-volume.js |
| findRealRegion | 16223 | 58 | — | 0260-volume.js |
| signChanges | 16282 | 9 | — | 0260-volume.js |
| polar | 16291 | 1 | — | 0260-volume.js |
| regionExpr | 16294 | 6 | — | 0260-volume.js |
| regionNumeric | 16302 | 10 | — | 0260-volume.js |
| regionDigits | 16313 | 1 | — | 0260-volume.js |
| regionExact | 16319 | 1 | — | 0260-volume.js |
| regionIntegral | 16322 | 9 | — | 0260-volume.js |
| aboutValue | 16332 | 1 | — | 0260-volume.js |
| computeVolume | 16335 | 32 | — | 0260-volume.js |
| encOffer | 16370 | 9 | — | 0260-volume.js |
| computeSurface | 16381 | 64 | — | 0260-volume.js |
| encD | 16468 | 1 | — | 0260-volume.js |
| encGrid | 16470 | 5 | — | 0260-volume.js |
| encParts | 16476 | 22 | — | 0260-volume.js |
| encEdge | 16500 | 14 | — | 0260-volume.js |
| nearSimples | 16515 | 12 | — | 0260-volume.js |
| nearSimple | 16527 | 1 | — | 0260-volume.js |
| shiftSq | 16529 | 1 | — | 0260-volume.js |
| encValues | 16531 | 1 | — | 0260-volume.js |
| encRound | 16533 | 39 | — | 0260-volume.js |
| encRect | 16574 | 33 | — | 0260-volume.js |
| encSum | 16609 | 28 | — | 0260-volume.js |
| encNumeric | 16639 | 6 | — | 0260-volume.js |
| encText | 16646 | 12 | — | 0260-volume.js |
| encExpr | 16660 | 13 | — | 0260-volume.js |
| encIntegral | 16675 | 20 | — | 0260-volume.js |
| encRegion | 16698 | 34 | — | 0260-volume.js |
| computeEnclosed | 16733 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16822 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16823 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16837 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16854 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16856 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 16955 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17027 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17044 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17044 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17046 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17053 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17068 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17076 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17082 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17116 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17126 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17137 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17221 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17227 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17245 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17318 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17320 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17329 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17354 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17385 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17451 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17471 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17484 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17495 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17496 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17502 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17552 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17553 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17559 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17583 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17592 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17623 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17630 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17633 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17640 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17658 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17662 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17677 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17682 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17683 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17858 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17871 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17921 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17929 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17945 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 17979 | 16 | — | 0290-3d-plot-1.js |
| realHost | 17997 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 17998 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18005 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18011 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18023 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18028 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18043 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18062 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18083 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18133 | 10 | — | 0290-3d-plot-1.js |
| labText | 18144 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18147 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18148 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18159 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18174 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18179 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18198 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18213 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18242 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18244 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18246 | 1 | — | 0290-3d-plot-1.js |
| digits | 18248 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18258 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18262 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18269 | 29 | — | 0290-3d-plot-1.js |
| digText | 18299 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18308 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18310 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18312 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18316 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18328 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18408 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18417 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18433 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18440 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18604 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18631 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18660 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18681 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18693 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18706 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18719 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18779 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18782 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18811 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18889 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18920 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 18962 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19008 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19015 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19021 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19030 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19035 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19041 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19042 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19043 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19047 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19048 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19049 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19057 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19109 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19133 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19190 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19220 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19251 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19275 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19282 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19337 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19344 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19555 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19574 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19617 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19620 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19621 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19623 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19627 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19633 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19748 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19796 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19816 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 19951 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 19964 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20021 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20142 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20307 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20350 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20550 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20571 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20573 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20584 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20603 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20634 | 1 | — | 0310-3d-plot-3.js |
| pp | 20636 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20639 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20646 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20656 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20663 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20701 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20741 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20749 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20756 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20786 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20788 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20795 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20812 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20826 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20901 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21016 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21086 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21115 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21168 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21193 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21252 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21264 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21516 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21520 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22303 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22316 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22337 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22368 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22588 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22589 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22591 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22600 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22601 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22603 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22606 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22607 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22613 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22624 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22625 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22638 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22671 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22683 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22703 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22726 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22750 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22771 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22786 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22806 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22831 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22841 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22864 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22893 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23414 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23420 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23422 | 16 | — | 0340-solid-from-a-profile.js |
| pfShape | 23439 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23497 | 2 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23500 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23512 | 186 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23705 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23708 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23711 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23712 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23713 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23739 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23746 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23758 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23767 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23787 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23810 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23816 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23820 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23839 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23877 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23921 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 23955 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 23957 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 23958 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 23964 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 23966 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 23978 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 23991 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24003 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24014 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24033 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24046 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24068 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24075 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24087 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24092 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24137 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24165 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24180 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24217 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24285 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24494 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24515 | 14 | — | 0380-user-definitions.js |
| noteNames | 24530 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24542 | 20 | — | 0380-user-definitions.js |
| openDefs | 24562 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24711 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24719 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24737 | 9 | — | 0390-exchange-rates.js |
| openRates | 24746 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24780 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24787 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24798 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24808 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24843 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24858 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24869 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24880 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24890 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 24926 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 24939 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 24946 | 12 | — | 0400-history-search-selection.js |
| selMore | 24958 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 24988 | 5 | — | 0400-history-search-selection.js |
| copySelected | 24993 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25004 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25008 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25021 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25026 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25051 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25076 | 12 | — | 0410-memory-keys.js |
| showMemory | 25088 | 4 | — | 0410-memory-keys.js |
| memOp | 25092 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25139 | 6 | — | 0420-what-is-new.js |
| NEWS | 25148 | 11 | — | 0420-what-is-new.js |
| tryTextbook | 25160 | 5 | — | 0420-what-is-new.js |
| closeNews | 25167 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25168 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25203 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25226 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25227 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25230 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25241 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25243 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25272 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25282 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25287 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25296 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25346 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25348 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25364 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25373 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25381 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25393 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25408 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25415 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25431 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25434 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25440 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25449 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25459 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25470 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25493 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25514 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25515 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25529 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25535 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25541 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25556 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25656 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25684 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25693 | 3 | — | 0440-everyday-calculations.js |
| decAlign | 25696 | 1 | — | 0440-everyday-calculations.js |
| decAdd | 25697 | 1 | — | 0440-everyday-calculations.js |
| decMul | 25698 | 1 | — | 0440-everyday-calculations.js |
| decNeg | 25699 | 1 | — | 0440-everyday-calculations.js |
| decCmp | 25700 | 1 | — | 0440-everyday-calculations.js |
| decDivText | 25703 | 7 | — | 0440-everyday-calculations.js |
| decText | 25712 | 6 | — | 0440-everyday-calculations.js |
| decShown | 25718 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25723 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25724 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25725 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25734 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25739 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25750 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25757 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25781 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25784 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25801 | 18 | — | 0440-everyday-calculations.js |
| exprNum | 25824 | 1 | — | 0440-everyday-calculations.js |
| exprIn | 25825 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25830 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25833 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25836 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25840 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25851 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25870 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26085 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26103 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26105 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26113 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26116 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26125 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26132 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26139 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26167 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26168 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26172 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26184 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26198 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26260 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26289 | 67 | — | 0440-everyday-calculations.js |
| splitExact | 26364 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26377 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26410 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26473 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26475 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26511 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26518 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26520 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26521 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26522 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26524 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26525 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26527 | 8 | — | 0445-everyday-calculations-2.js |
| countExact | 26539 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26545 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26548 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26549 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26553 | 52 | — | 0445-everyday-calculations-2.js |
| buyLine | 26607 | 9 | — | 0445-everyday-calculations-2.js |
| buyLines | 26616 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26626 | 84 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26716 | 66 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26784 | 41 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26827 | 68 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 26896 | 33 | — | 0445-everyday-calculations-2.js |
| fxRate | 26933 | 7 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 26940 | 50 | — | 0445-everyday-calculations-2.js |
| eraOf | 26994 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27001 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27003 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27023 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27024 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27025 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27027 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27030 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27031 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27077 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27092 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27096 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27102 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27108 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27154 | 1 | — | 0450-conversion.js |
| fuelFrom | 27155 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27158 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27177 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27179 | 5 | — | 0460-statistics-1.js |
| statNum | 27185 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27200 | 5 | — | 0460-statistics-1.js |
| statVal | 27209 | 4 | — | 0460-statistics-1.js |
| statPlain | 27220 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27241 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27253 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27264 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27277 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27284 | 4 | — | 0460-statistics-1.js |
| statMedian | 27294 | 1 | — | 0460-statistics-1.js |
| statSum | 27298 | 5 | — | 0460-statistics-1.js |
| statOne | 27304 | 17 | — | 0460-statistics-1.js |
| allSame | 27324 | 1 | — | 0460-statistics-1.js |
| statLine | 27327 | 17 | — | 0460-statistics-1.js |
| statR2 | 27346 | 10 | — | 0460-statistics-1.js |
| statModels | 27357 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27476 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27486 | 14 | — | 0460-statistics-1.js |
| slipKey | 27528 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27530 | 155 | — | 0460-statistics-1.js |
| importDecode | 27700 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27717 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27738 | 7 | — | 0460-statistics-1.js |
| importParse | 27746 | 33 | — | 0460-statistics-1.js |
| importFailText | 27779 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27790 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27805 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 27880 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 27905 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 27911 | 2 | — | 0460-statistics-1.js |
| noteWord | 27914 | 1 | — | 0460-statistics-1.js |
| noteUses | 27916 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 27925 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28576 | 9 | — | 0460-statistics-1.js |
| DISTS | 28586 | 7 | — | 0460-statistics-1.js |
| distCheck | 28595 | 7 | — | 0460-statistics-1.js |
| distPdf | 28603 | 14 | — | 0460-statistics-1.js |
| distMoments | 28618 | 7 | — | 0470-statistics-2.js |
| distRange | 28625 | 8 | — | 0470-statistics-2.js |
| distExpr | 28636 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28653 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28696 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28724 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28740 | 8 | — | 0470-statistics-2.js |
| tickNum | 28748 | 1 | — | 0470-statistics-2.js |
| binStep | 28752 | 10 | — | 0470-statistics-2.js |
| statPoly | 28763 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28784 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28786 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28787 | 695 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29482 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29845 | 1 | — | 0480-tools-1.js |
| toolMatches | 29846 | 6 | — | 0480-tools-1.js |
| toolTexts | 29857 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 29870 | 1 | — | 0480-tools-1.js |
| loadIT0 | 29879 | 4 | — | 0480-tools-1.js |
| toolMoment | 29888 | 1 | — | 0480-tools-1.js |
| toolCopy | 29889 | 1 | — | 0480-tools-1.js |
| toolKeep | 29890 | 1 | — | 0480-tools-1.js |
| toolMemo | 29892 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 29893 | 1 | — | 0480-tools-1.js |
| itApi | 29894 | 8 | — | 0480-tools-1.js |
| loadCAD | 29903 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 29909 | 4 | — | 0480-tools-1.js |
| cadApi | 29913 | 12 | — | 0480-tools-1.js |
| openCAD | 29925 | 4 | — | 0480-tools-1.js |
| pickCad | 29931 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 29956 | 8 | — | 0480-tools-1.js |
| cadArrived | 29964 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 29991 | 1 | — | 0480-tools-1.js |
| loadAR0 | 29994 | 4 | — | 0480-tools-1.js |
| arApi | 30000 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30007 | 3 | — | 0480-tools-1.js |
| loadTech | 30013 | 4 | — | 0480-tools-1.js |
| jsonOf | 30017 | 1 | — | 0480-tools-1.js |
| techApi | 30018 | 23 | — | 0480-tools-1.js |
| openTech | 30041 | 3 | — | 0480-tools-1.js |
| addToolLine | 30046 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30057 | 1 | — | 0480-tools-1.js |
| itKindOf | 30062 | 10 | — | 0480-tools-1.js |
| itWork | 30072 | 4 | — | 0480-tools-1.js |
| itPreview | 30077 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30085 | 6 | — | 0480-tools-1.js |
| updateItBand | 30094 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30110 | 3 | — | 0480-tools-1.js |
| useTool | 30113 | 11 | — | 0480-tools-1.js |
| toolRow | 30124 | 5 | — | 0480-tools-1.js |
| openTools | 30129 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30172 | 2 | — | 0480-tools-1.js |
| PV | 30175 | 23 | — | 0480-tools-1.js |
| PHYS | 30200 | 144 | — | 0480-tools-1.js |
| sigDigits | 30345 | 8 | — | 0480-tools-1.js |
| sigRound | 30355 | 13 | — | 0480-tools-1.js |
| unitShow | 30369 | 1 | — | 0480-tools-1.js |
| supNum | 30370 | 1 | — | 0480-tools-1.js |
| unitDim | 30373 | 8 | — | 0480-tools-1.js |
| physValue | 30383 | 11 | — | 0480-tools-1.js |
| physParse | 30395 | 6 | — | 0480-tools-1.js |
| physSolve | 30402 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30442 | 185 | — | 0480-tools-1.js |
| PR_UNITS | 30635 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30636 | 1 | — | 0480-tools-1.js |
| prRng | 30639 | 5 | — | 0480-tools-1.js |
| prGcd | 30644 | 1 | — | 0480-tools-1.js |
| prQ | 30645 | 1 | — | 0480-tools-1.js |
| prQtext | 30646 | 1 | — | 0480-tools-1.js |
| prPoly | 30649 | 9 | — | 0480-tools-1.js |
| prMake | 30659 | 75 | — | 0480-tools-1.js |
| prSteps | 30735 | 1 | — | 0480-tools-1.js |
| prAsk | 30736 | 6 | — | 0480-tools-1.js |
| prAnswer | 30743 | 8 | — | 0480-tools-1.js |
| prParts | 30752 | 7 | — | 0480-tools-1.js |
| prJudge | 30760 | 23 | — | 0480-tools-1.js |
| prHint | 30784 | 11 | — | 0480-tools-1.js |
| prRedo | 30795 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30796 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30797 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30801 | 2 | — | 0480-tools-1.js |
| prIsIT | 30803 | 1 | — | 0480-tools-1.js |
| prSub | 30804 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30805 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30806 | 76 | — | 0480-tools-1.js |
| prAskIT | 30882 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 30908 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 30920 | 18 | — | 0480-tools-1.js |
| prHintIT | 30939 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 30967 | 32 | — | 0480-tools-1.js |
| itGoName | 31115 | 6 | — | 0490-tools-2.js |
| itGo | 31121 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31126 | 23 | — | 0490-tools-2.js |
| openITIndex | 31149 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31163 | 13 | — | 0490-tools-2.js |
| prPrint | 31176 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31186 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31296 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31380 | 1 | — | 0490-tools-2.js |
| cardOf | 31389 | 1 | — | 0490-tools-2.js |
| levelName | 31390 | 1 | — | 0490-tools-2.js |
| openLearn | 31391 | 29 | — | 0490-tools-2.js |
| cardGraph | 31421 | 34 | — | 0490-tools-2.js |
| cardExample | 31456 | 18 | — | 0490-tools-2.js |
| cardSection | 31474 | 1 | — | 0490-tools-2.js |
| openCard | 31476 | 34 | — | 0490-tools-2.js |
| autoArgs | 31511 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31521 | 27 | — | 0490-tools-2.js |
| keyWhere | 31552 | 8 | — | 0490-tools-2.js |
| howShown | 31560 | 1 | — | 0490-tools-2.js |
| howGo | 31561 | 1 | — | 0490-tools-2.js |
| howRow | 31562 | 9 | — | 0490-tools-2.js |
| cardForLine | 31572 | 24 | — | 0490-tools-2.js |
| cardKeys | 31597 | 1 | — | 0490-tools-2.js |
| cardHow | 31602 | 7 | — | 0490-tools-2.js |
| lsE | 31610 | 1 | — | 0490-tools-2.js |
| lsS | 31611 | 1 | — | 0490-tools-2.js |
| lessonFill | 31622 | 10 | — | 0490-tools-2.js |
| prHow | 31633 | 1 | — | 0490-tools-2.js |
| unitSheet | 31636 | 10 | — | 0490-tools-2.js |
| newestLine | 31649 | 1 | — | 0490-tools-2.js |
| openToolId | 31650 | 1 | — | 0490-tools-2.js |
| open3dTry | 31651 | 7 | — | 0490-tools-2.js |
| needLine | 31658 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31659 | 36 | — | 0490-tools-2.js |
| openAppCard | 31695 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31714 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31719 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31727 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31739 | 8 | — | 0500-lists.js |
| openLists | 31747 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31757 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31810 | 2 | — | 0510-result-actions.js |
| copyActs | 31812 | 1 | — | 0510-result-actions.js |
| valueSheet | 31813 | 6 | — | 0510-result-actions.js |
| resultSheet | 31821 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31835 | 7 | — | 0510-result-actions.js |
| keepResult | 31847 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32004 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32202 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32235 | 10 | — | 0520-settings.js |
| fitBar | 32249 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32260 | 10 | — | 0520-settings.js |
| precisionSheet | 32271 | 14 | — | 0520-settings.js |
| cycle | 32285 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32311 | 5 | — | 0530-about.js |
| shareApp | 32317 | 6 | — | 0530-about.js |
| sendFeedback | 32325 | 9 | — | 0530-about.js |
| openAbout | 32334 | 51 | — | 0530-about.js |
| loadLicenses | 32386 | 10 | — | 0530-about.js |
| openLicenses | 32396 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32429 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32466 | 5 | — | 0540-pro.js |
| openTerms | 32474 | 1 | — | 0540-pro.js |
| cautionLine | 32480 | 4 | — | 0540-pro.js |
| joinSentences | 32485 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32490 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32502 | 1 | — | 0540-pro.js |
| PRO_LINE | 32504 | 24 | — | 0540-pro.js |
| PRO_INFO | 32529 | 32 | — | 0540-pro.js |
| proFeatures | 32565 | 7 | — | 0540-pro.js |
| proIco | 32595 | 6 | — | 0540-pro.js |
| freeFeatures | 32602 | 6 | — | 0540-pro.js |
| openPro | 32608 | 7 | — | 0540-pro.js |
| proStrip | 32619 | 18 | — | 0540-pro.js |
| fillPro | 32637 | 78 | — | 0540-pro.js |
| buyPro | 32715 | 4 | — | 0540-pro.js |
| restorePro | 32719 | 5 | — | 0540-pro.js |
| proChanged | 32725 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32741 | 30 | — | 0550-export.js |
| plainNumber | 32772 | 5 | — | 0550-export.js |
| clearHistImport | 32785 | 4 | histImport | 0550-export.js |
| importHistory | 32789 | 6 | histImport | 0550-export.js |
| fitFormOk | 32809 | 1 | — | 0550-export.js |
| histArith | 32810 | 15 | — | 0550-export.js |
| histValueOk | 32825 | 1 | — | 0550-export.js |
| histDec | 32833 | 1 | — | 0550-export.js |
| histKindCell | 32839 | 1 | — | 0550-export.js |
| histSolFits | 32845 | 7 | — | 0550-export.js |
| histValueFits | 32855 | 13 | — | 0550-export.js |
| histToolFromFile | 32872 | 15 | — | 0550-export.js |
| histKeyExpr | 32888 | 1 | — | 0550-export.js |
| histFromComma | 32890 | 7 | — | 0550-export.js |
| histFromFile | 32901 | 6 | — | 0550-export.js |
| histExprFromFile | 32910 | 4 | — | 0550-export.js |
| histMinute | 32916 | 1 | — | 0550-export.js |
| histFileSame | 32929 | 21 | — | 0550-export.js |
| histAnswerKey | 32953 | 6 | — | 0550-export.js |
| histSameLine | 32959 | 7 | — | 0550-export.js |
| renumberRead | 32970 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 32983 | 6 | — | 0550-export.js |
| parseHistoryFile | 32990 | 66 | — | 0550-export.js |
| histCsvKey | 33063 | 1 | — | 0550-export.js |
| readHistoryFile | 33072 | 66 | histPinned | 0550-export.js |
| historyFileText | 33142 | 1 | — | 0550-export.js |
| exportHistory | 33145 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33176 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33181 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33189 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33199 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33205 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33214 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33232 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33262 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33285 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33292 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33327 | 7 | — | 0570-back-pause.js |
| resetKeys | 33338 | 14 | — | 0570-back-pause.js |
| resetSheet | 33352 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33377 | 12 | — | 0570-back-pause.js |
| undoReady | 33391 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33395 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33397 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33400 | 7 | — | 0570-back-pause.js |
| resetAll | 33407 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33437 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33443 | 10 | — | 0570-back-pause.js |
| resetUndo | 33453 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33513 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33522 | 9 | — | 0570-back-pause.js |
| plainObj | 33531 | 1 | — | 0570-back-pause.js |
| nameOk | 33533 | 1 | — | 0570-back-pause.js |
| textOk | 33534 | 1 | — | 0570-back-pause.js |
| defVarOk | 33535 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33536 | 1 | — | 0570-back-pause.js |
| backupValue | 33538 | 38 | — | 0570-back-pause.js |
| backupCheck | 33579 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33628 | 4 | — | 0570-back-pause.js |
| utf8Size | 33653 | 10 | — | 0570-back-pause.js |
| megabytes | 33663 | 1 | — | 0570-back-pause.js |
| groupedInt | 33664 | 1 | — | 0570-back-pause.js |
| backupOver | 33666 | 35 | — | 0570-back-pause.js |
| backupData | 33702 | 23 | — | 0570-back-pause.js |
| backupExport | 33725 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33762 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33776 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33794 | 13 | — | 0570-back-pause.js |
| backupArrived | 33808 | 7 | — | 0570-back-pause.js |
| backupSheet | 33816 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33842 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 33891 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 33892 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 33925 | 3 | — | 0580-boot.js |
| activeSkin | 33928 | 1 | — | 0580-boot.js |
| skinFace | 33930 | 6 | — | 0580-boot.js |
| openSettingAt | 33937 | 8 | — | 0580-boot.js |
| openThemes | 33946 | 5 | — | 0580-boot.js |
| closeSkinTip | 33956 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 33957 | 21 | skinTip | 0580-boot.js |
| tellBars | 33981 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 33991 | 7 | — | 0580-boot.js |
| addKeyHint | 33999 | 4 | — | 0580-boot.js |
| syncKeyHints | 34003 | 6 | — | 0580-boot.js |
| fitKeyHints | 34011 | 13 | — | 0580-boot.js |
| applyTheme | 34025 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34056 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34080 | 20 | — | 0580-boot.js |
| chooseLanguage | 34103 | 5 | — | 0580-boot.js |
| langAutoLabel | 34109 | 5 | — | 0580-boot.js |
| langAutoNote | 34114 | 1 | — | 0580-boot.js |
| setLanguage | 34115 | 25 | — | 0580-boot.js |
| boot | 34164 | 28 | — | 0580-boot.js |
| startupMark | 34197 | 8 | — | 0580-boot.js |
| startEngine | 34205 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
