# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,018、ページの関数の一番上の関数 1,574、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22379 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30144 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29186 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23752 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22123 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5053 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27049 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25173 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15946 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33577 | 202 | settings | 0520-settings.js |
| openPlot | 13115 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21209 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24391 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31853 | 191 | tools | 0480-tools-1.js |
| openWhole | 8666 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18532 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20203 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19294 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16169 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21001 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30881 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28787 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10935 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25480 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31611 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16734 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15691 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15446 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13792 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20675 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11097 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27279 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10399 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25653 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7820 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25781 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29060 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11975 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35646 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5030 | 3 | 2 | commit, commitWork |
| stopping | 5030 | 3 | 2 | commit, commitWork |
| skinTip | 35711 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5030 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11437 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11975 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34393 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3070 | 11 | 1 | startEngine |
| ansNos | 1401 | 8 | 1 | setAnsNos |
| PRO | 971 | 6 | 1 | proChanged |
| keysFolded | 2052 | 6 | 1 | foldKeys |
| dualKeys | 2008 | 5 | 1 | applyDualKeys |
| histTouching | 1535 | 4 | 1 | histTouchEnd |
| rpnKeys | 1961 | 4 | 1 | buildKeypad |
| digitsSeen | 26494 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33906 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1520 | 2 | 1 | showPreview |
| progEl | 2180 | 2 | 1 | progBand |
| previewTimer | 3070 | 2 | 1 | exprChanged |
| busyTimer | 5030 | 2 | 1 | commitWork |
| flashTimer | 5324 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 850 | 13 | — | 0050-number-format.js |
| commaMath | 864 | 17 | — | 0050-number-format.js |
| decSign | 882 | 1 | — | 0050-number-format.js |
| digitSpaces | 894 | 21 | — | 0050-number-format.js |
| groupedRun | 918 | 11 | — | 0050-number-format.js |
| formatProblem | 930 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 972 | 8 | — | 0060-pro.js |
| proOffered | 980 | 1 | — | 0060-pro.js |
| hasPro | 981 | 1 | — | 0060-pro.js |
| proGate | 1052 | 6 | — | 0060-pro.js |
| maxPrecision | 1058 | 1 | — | 0060-pro.js |
| try3dLeft | 1068 | 4 | — | 0060-pro.js |
| can3d | 1072 | 1 | — | 0060-pro.js |
| may3d | 1074 | 1 | — | 0060-pro.js |
| open3dOk | 1076 | 6 | — | 0060-pro.js |
| startTry3d | 1082 | 6 | — | 0060-pro.js |
| endTry3d | 1089 | 7 | — | 0060-pro.js |
| showTry3d | 1096 | 1 | — | 0060-pro.js |
| trycadLeft | 1101 | 1 | — | 0060-pro.js |
| trycadMark | 1105 | 1 | — | 0060-pro.js |
| trycadWasOn | 1106 | 1 | — | 0060-pro.js |
| cadOk | 1107 | 12 | — | 0060-pro.js |
| endTrycad | 1119 | 6 | — | 0060-pro.js |
| left3d | 1127 | 6 | — | 0060-pro.js |
| reviewApi | 1157 | 4 | — | 0060-pro.js |
| reviewRec | 1161 | 1 | — | 0060-pro.js |
| installTime | 1169 | 6 | — | 0060-pro.js |
| reviewWhy | 1176 | 22 | — | 0060-pro.js |
| reviewMoment | 1199 | 6 | — | 0060-pro.js |
| askReview | 1205 | 6 | — | 0060-pro.js |
| reviewNote | 1211 | 1 | — | 0060-pro.js |
| noteUse | 1217 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1222 | 9 | — | 0060-pro.js |
| reviewDone | 1232 | 7 | — | 0060-pro.js |
| decimalsOnly | 1246 | 1 | — | 0060-pro.js |
| optsFor | 1247 | 4 | — | 0060-pro.js |
| addNotes | 1254 | 4 | — | 0060-pro.js |
| exactBeside | 1261 | 4 | — | 0060-pro.js |
| plainerForms | 1265 | 16 | — | 0060-pro.js |
| engineOpts | 1281 | 7 | — | 0060-pro.js |
| timeLimit | 1291 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1309 | 14 | — | 0070-history.js |
| histLineCheck | 1349 | 16 | — | 0070-history.js |
| validAnsNo | 1365 | 1 | — | 0070-history.js |
| histNoOf | 1383 | 1 | — | 0070-history.js |
| numberLines | 1386 | 6 | histNo | 0070-history.js |
| ansSkip | 1400 | 1 | — | 0070-history.js |
| setAnsNos | 1409 | 4 | ansNos | 0070-history.js |
| ansOf | 1415 | 13 | — | 0070-history.js |
| ansFollowHistory | 1430 | 12 | — | 0070-history.js |
| ansNowIndex | 1443 | 6 | — | 0070-history.js |
| toAsk | 1464 | 1 | — | 0070-history.js |
| askUses | 1465 | 16 | — | 0070-history.js |
| saveHistoryNow | 1482 | 1 | — | 0070-history.js |
| trimHistory | 1485 | 6 | — | 0070-history.js |
| clip | 1497 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1546 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1552 | 1 | — | 0080-elements-1.js |
| histUser | 1553 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1554 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1580 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1595 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1606 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1628 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1634 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1653 | 1 | — | 0080-elements-1.js |
| pinchApply | 1656 | 9 | — | 0080-elements-1.js |
| freezeLong | 1669 | 9 | — | 0080-elements-1.js |
| thawLong | 1678 | 1 | — | 0080-elements-1.js |
| bindPinch | 1679 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1789 | 1 | — | 0080-elements-1.js |
| makeKey | 1828 | 44 | — | 0080-elements-1.js |
| bindPress | 1875 | 26 | — | 0080-elements-1.js |
| openVarPop | 1904 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1918 | 1 | — | 0080-elements-1.js |
| symPage | 1922 | 22 | — | 0080-elements-1.js |
| symFields | 1945 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1962 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2010 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2033 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2034 | 12 | — | 0080-elements-1.js |
| foldKeys | 2053 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2069 | 35 | — | 0080-elements-1.js |
| setPage | 2104 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2117 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2130 | 9 | — | 0080-elements-1.js |
| progOn | 2150 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2151 | 4 | — | 0080-elements-1.js |
| progType | 2156 | 7 | — | 0080-elements-1.js |
| progInt | 2164 | 5 | — | 0080-elements-1.js |
| progParts | 2169 | 11 | — | 0080-elements-1.js |
| progBand | 2181 | 10 | progEl | 0080-elements-1.js |
| progSave | 2191 | 1 | — | 0080-elements-1.js |
| rpnClean | 2207 | 9 | — | 0080-elements-1.js |
| rpnItem | 2217 | 8 | — | 0080-elements-1.js |
| rpnLine | 2226 | 1 | — | 0080-elements-1.js |
| rpnFill | 2228 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2235 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2242 | 1 | — | 0080-elements-1.js |
| rpnSave | 2244 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2245 | 1 | — | 0080-elements-1.js |
| rpnKey | 2249 | 7 | — | 0080-elements-1.js |
| rpnArg | 2259 | 14 | — | 0080-elements-1.js |
| rpnWork | 2276 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2286 | 1 | — | 0080-elements-1.js |
| rpnTake | 2287 | 15 | — | 0080-elements-1.js |
| rpnOp | 2302 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2327 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2338 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2349 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2355 | 7 | — | 0080-elements-1.js |
| rpnShown | 2366 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2379 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2410 | 6 | — | 0080-elements-1.js |
| progRefresh | 2417 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2422 | 37 | — | 0080-elements-1.js |
| offerUndo | 2468 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2473 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2491 | 8 | — | 0080-elements-1.js |
| tgt | 2503 | 1 | — | 0080-elements-1.js |
| targetChanged | 2504 | 1 | — | 0080-elements-1.js |
| boxSelected | 2506 | 1 | — | 0080-elements-1.js |
| insert | 2507 | 32 | — | 0080-elements-1.js |
| naturalKey | 2544 | 17 | — | 0080-elements-1.js |
| naturalMove | 2563 | 11 | — | 0080-elements-1.js |
| mlOn | 2581 | 1 | — | 0080-elements-1.js |
| mlLoad | 2582 | 10 | — | 0080-elements-1.js |
| mlSetup | 2593 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2622 | 1 | — | 0080-elements-1.js |
| mlFromField | 2625 | 12 | — | 0080-elements-1.js |
| mlChanged | 2638 | 12 | — | 0080-elements-1.js |
| mlTidy | 2653 | 5 | — | 0080-elements-1.js |
| mlWords | 2659 | 5 | — | 0080-elements-1.js |
| mlTeX | 2669 | 15 | — | 0080-elements-1.js |
| mlInsert | 2685 | 11 | — | 0080-elements-1.js |
| mlAction | 2697 | 9 | — | 0080-elements-1.js |
| action | 2706 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2796 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2914 | 14 | — | 0080-elements-1.js |
| autosize | 2928 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2950 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2957 | 15 | — | 0080-elements-1.js |
| revealX | 2972 | 15 | — | 0080-elements-1.js |
| focusExpr | 2987 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3005 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3037 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3053 | 7 | — | 0090-elements-2.js |
| normalizeField | 3060 | 7 | — | 0090-elements-2.js |
| noteField | 3077 | 9 | — | 0090-elements-2.js |
| stepField | 3086 | 13 | — | 0090-elements-2.js |
| syncTyping | 3101 | 1 | — | 0090-elements-2.js |
| exprChanged | 3102 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3123 | 1 | — | 0090-elements-2.js |
| updateMathView | 3127 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3157 | 8 | — | 0090-elements-2.js |
| mathMarks | 3168 | 9 | — | 0090-elements-2.js |
| naturalSource | 3180 | 8 | — | 0090-elements-2.js |
| revealAt | 3188 | 10 | — | 0090-elements-2.js |
| revealIn | 3199 | 5 | — | 0090-elements-2.js |
| inputNotes | 3237 | 82 | — | 0090-elements-2.js |
| withNotes | 3320 | 10 | — | 0090-elements-2.js |
| previewFor | 3332 | 25 | — | 0090-elements-2.js |
| runPreview | 3357 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3394 | 16 | — | 0090-elements-2.js |
| shownText | 3411 | 6 | — | 0090-elements-2.js |
| displayResult | 3417 | 6 | — | 0090-elements-2.js |
| copyResultText | 3425 | 5 | — | 0090-elements-2.js |
| latexOf | 3433 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3467 | 20 | — | 0090-elements-2.js |
| ungroupText | 3489 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3495 | 4 | — | 0090-elements-2.js |
| resultText | 3499 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3510 | 40 | — | 0090-elements-2.js |
| supText | 3563 | 1 | — | 0090-elements-2.js |
| topApprox | 3565 | 13 | — | 0090-elements-2.js |
| resultLines | 3579 | 7 | — | 0090-elements-2.js |
| hasUnits | 3587 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3592 | 7 | — | 0090-elements-2.js |
| numberNodes | 3602 | 41 | — | 0090-elements-2.js |
| plainInto | 3644 | 13 | — | 0090-elements-2.js |
| groupText | 3663 | 14 | — | 0090-elements-2.js |
| mathWords | 3681 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3745 | 8 | — | 0090-elements-2.js |
| mjLoad | 3759 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3779 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3816 | 7 | — | 0090-elements-2.js |
| showResult | 3823 | 20 | — | 0090-elements-2.js |
| fitLines | 3845 | 27 | — | 0090-elements-2.js |
| mathResult | 3878 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4018 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4019 | 6 | — | 0090-elements-2.js |
| endsOpen | 4026 | 1 | — | 0090-elements-2.js |
| localMessage | 4027 | 13 | — | 0090-elements-2.js |
| sayable | 4048 | 1 | — | 0090-elements-2.js |
| POLE | 4049 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4050 | 1 | — | 0090-elements-2.js |
| typedCall | 4052 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4063 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4076 | 1 | — | 0100-giac-1.js |
| casKind | 4077 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4096 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4108 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4118 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4128 | 10 | — | 0100-giac-1.js |
| casHint | 4139 | 13 | — | 0100-giac-1.js |
| casLoad | 4155 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4159 | 9 | — | 0100-giac-1.js |
| casFailText | 4170 | 1 | — | 0100-giac-1.js |
| casPlain | 4177 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4178 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4183 | 6 | — | 0100-giac-1.js |
| casSame | 4191 | 5 | — | 0100-giac-1.js |
| casNum | 4212 | 6 | — | 0100-giac-1.js |
| casClose | 4220 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4225 | 1 | — | 0100-giac-1.js |
| listOf | 4226 | 1 | — | 0100-giac-1.js |
| casCheck | 4227 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4335 | 5 | — | 0100-giac-1.js |
| casDefinite | 4345 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4397 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4429 | 23 | — | 0100-giac-1.js |
| topSplit | 4453 | 9 | — | 0100-giac-1.js |
| casAngled | 4468 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4474 | 12 | — | 0100-giac-1.js |
| casTry | 4486 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4621 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4640 | 65 | — | 0100-giac-1.js |
| topArgs | 4706 | 10 | — | 0100-giac-1.js |
| engineForm | 4720 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4721 | 77 | — | 0100-giac-1.js |
| exactAgain | 4809 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4820 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4857 | 15 | — | 0100-giac-1.js |
| quantityName | 4872 | 1 | — | 0100-giac-1.js |
| dimText | 4874 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4886 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4891 | 25 | — | 0100-giac-1.js |
| showPreview | 4924 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4936 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4937 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4938 | 36 | — | 0100-giac-1.js |
| inchHint | 4977 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4988 | 1 | — | 0100-giac-1.js |
| symbolNote | 4991 | 20 | — | 0100-giac-1.js |
| inchNote | 5011 | 11 | — | 0100-giac-1.js |
| cutMessage | 5023 | 6 | — | 0100-giac-1.js |
| commit | 5041 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5053 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5318 | 1 | — | 0100-giac-1.js |
| keptStale | 5319 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5321 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5325 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5332 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5376 | 19 | — | 0100-giac-1.js |
| releaseKept | 5397 | 31 | kept | 0100-giac-1.js |
| keptCut | 5433 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5481 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5504 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5514 | 16 | — | 0100-giac-1.js |
| definitionMade | 5530 | 27 | — | 0100-giac-1.js |
| setInput | 5557 | 8 | — | 0100-giac-1.js |
| hasAns | 5571 | 1 | — | 0110-giac-2.js |
| ansResolved | 5572 | 13 | — | 0110-giac-2.js |
| ansAgain | 5590 | 22 | ansLater | 0110-giac-2.js |
| announce | 5635 | 7 | — | 0110-giac-2.js |
| formBoxes | 5668 | 1 | — | 0110-giac-2.js |
| cfRow | 5670 | 1 | — | 0110-giac-2.js |
| cfCol | 5671 | 1 | — | 0110-giac-2.js |
| cfOp | 5672 | 1 | — | 0110-giac-2.js |
| cfBig | 5673 | 1 | — | 0110-giac-2.js |
| cfT | 5674 | 1 | — | 0110-giac-2.js |
| cfLbl | 5675 | 1 | — | 0110-giac-2.js |
| textWidth | 5775 | 1 | — | 0110-giac-2.js |
| cfTeX | 5777 | 1 | — | 0110-giac-2.js |
| renderTeX | 5778 | 4 | — | 0110-giac-2.js |
| scanBox | 5786 | 11 | — | 0110-giac-2.js |
| boxText | 5798 | 5 | — | 0110-giac-2.js |
| isName | 5803 | 1 | — | 0110-giac-2.js |
| asUnknown | 5806 | 5 | — | 0110-giac-2.js |
| formUnknown | 5814 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5816 | 9 | — | 0110-giac-2.js |
| formVar | 5826 | 5 | — | 0110-giac-2.js |
| formValue | 5831 | 10 | — | 0110-giac-2.js |
| eqNames | 5842 | 4 | — | 0110-giac-2.js |
| countEq | 5846 | 1 | — | 0110-giac-2.js |
| formProblems | 5848 | 36 | — | 0110-giac-2.js |
| formMissing | 5885 | 9 | — | 0110-giac-2.js |
| openForm | 5895 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6016 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6078 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6102 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6152 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6156 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6191 | 7 | — | 0110-giac-2.js |
| showCellPos | 6198 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6203 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6231 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6241 | 1 | — | 0110-giac-2.js |
| buildEquations | 6242 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6276 | 2 | — | 0110-giac-2.js |
| removeEquation | 6278 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6289 | 6 | — | 0110-giac-2.js |
| eqSide | 6296 | 5 | — | 0110-giac-2.js |
| solveExpr | 6301 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6315 | 4 | — | 0110-giac-2.js |
| closeForm | 6319 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6331 | 4 | — | 0110-giac-2.js |
| focusBox | 6338 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6347 | 11 | — | 0110-giac-2.js |
| formEnter | 6361 | 17 | — | 0110-giac-2.js |
| formChanged | 6378 | 63 | — | 0110-giac-2.js |
| revealResult | 6445 | 14 | — | 0110-giac-2.js |
| formInsert | 6460 | 17 | — | 0110-giac-2.js |
| formCalculate | 6477 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6510 | 8 | — | 0110-giac-2.js |
| formRestore | 6518 | 8 | — | 0110-giac-2.js |
| formRemember | 6527 | 19 | — | 0110-giac-2.js |
| keepDraft | 6549 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6554 | 5 | — | 0110-giac-2.js |
| formStep | 6560 | 14 | — | 0110-giac-2.js |
| formClear | 6574 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6585 | 23 | — | 0110-giac-2.js |
| matrixCells | 6609 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6619 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6632 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6649 | 11 | — | 0110-giac-2.js |
| pasteValue | 6662 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6670 | 10 | — | 0110-giac-2.js |
| pastedValues | 6681 | 12 | — | 0110-giac-2.js |
| pasteText | 6695 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6701 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6768 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6777 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6806 | 27 | — | 0110-giac-2.js |
| parseBlock | 6833 | 17 | — | 0110-giac-2.js |
| formPaste | 6850 | 42 | — | 0110-giac-2.js |
| splitTop | 6894 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6905 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6948 | 8 | — | 0110-giac-2.js |
| hasX | 6962 | 1 | — | 0110-giac-2.js |
| hasVar | 6963 | 1 | — | 0110-giac-2.js |
| r6 | 6964 | 1 | — | 0110-giac-2.js |
| eqVars | 6965 | 4 | — | 0110-giac-2.js |
| formGraphable | 6969 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6989 | 11 | — | 0110-giac-2.js |
| around | 7000 | 1 | — | 0110-giac-2.js |
| pairText | 7001 | 1 | — | 0110-giac-2.js |
| formGraph | 7002 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7086 | 11 | — | 0120-giac-3.js |
| plotSystem | 7098 | 15 | — | 0120-giac-3.js |
| matrixRows | 7124 | 15 | — | 0120-giac-3.js |
| graphRoute | 7139 | 32 | — | 0120-giac-3.js |
| graphOf | 7171 | 23 | — | 0120-giac-3.js |
| graphLabel | 7195 | 2 | — | 0120-giac-3.js |
| plottable | 7202 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7211 | 1 | — | 0120-giac-3.js |
| beforeClose | 7213 | 4 | — | 0120-giac-3.js |
| selectBox | 7219 | 17 | — | 0120-giac-3.js |
| firstPart | 7238 | 5 | — | 0120-giac-3.js |
| referenceParts | 7256 | 1 | — | 0120-giac-3.js |
| referenceText | 7257 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7258 | 1 | — | 0120-giac-3.js |
| lineRefs | 7260 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7261 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7283 | 16 | — | 0120-giac-3.js |
| rowValue | 7304 | 7 | — | 0120-giac-3.js |
| insertText | 7314 | 7 | — | 0120-giac-3.js |
| wrapValue | 7321 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7335 | 7 | — | 0120-giac-3.js |
| roundHowText | 7343 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7349 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7374 | 4 | — | 0120-giac-3.js |
| halfUlp | 7379 | 5 | — | 0120-giac-3.js |
| keptValue | 7391 | 7 | — | 0120-giac-3.js |
| applyUnc | 7400 | 10 | — | 0120-giac-3.js |
| settlePM | 7414 | 1 | — | 0120-giac-3.js |
| settleUnc | 7419 | 21 | — | 0120-giac-3.js |
| pmRight | 7458 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7459 | 1 | — | 0120-giac-3.js |
| lossKind | 7460 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7475 | 1 | — | 0120-giac-3.js |
| lossFound | 7478 | 17 | — | 0120-giac-3.js |
| settleLoss | 7497 | 31 | — | 0120-giac-3.js |
| lossPreview | 7530 | 6 | — | 0120-giac-3.js |
| decParts | 7538 | 6 | — | 0120-giac-3.js |
| sigDigits | 7545 | 1 | — | 0120-giac-3.js |
| roundSig | 7547 | 12 | — | 0120-giac-3.js |
| decAgree | 7560 | 7 | — | 0120-giac-3.js |
| curPrecision | 7568 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7572 | 1 | — | 0120-giac-3.js |
| ansBack | 7588 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7607 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7610 | 1 | — | 0120-giac-3.js |
| bigTried | 7611 | 1 | — | 0120-giac-3.js |
| hpGet | 7612 | 1 | — | 0120-giac-3.js |
| selUnc | 7616 | 5 | — | 0120-giac-3.js |
| lineUsable | 7622 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7624 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7628 | 5 | — | 0120-giac-3.js |
| refApprox | 7634 | 10 | — | 0120-giac-3.js |
| refineRefs | 7648 | 30 | — | 0120-giac-3.js |
| lineAgain | 7683 | 1 | — | 0120-giac-3.js |
| bigExact | 7684 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7726 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7738 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7744 | 4 | — | 0120-giac-3.js |
| insertResult | 7749 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7787 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7796 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7798 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7804 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7805 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7813 | 1 | — | 0120-giac-3.js |
| renderHistory | 7821 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7860 | 4 | — | 0120-giac-3.js |
| drawOlder | 7864 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7879 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7883 | 12 | — | 0120-giac-3.js |
| historyItem | 7896 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7959 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7985 | 16 | — | 0120-giac-3.js |
| oneItems | 8006 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8007 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8008 | 11 | — | 0120-giac-3.js |
| oneLines | 8019 | 14 | — | 0120-giac-3.js |
| edgeFade | 8035 | 6 | — | 0120-giac-3.js |
| fadeSel | 8045 | 1 | — | 0120-giac-3.js |
| fadesIn | 8046 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8059 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8068 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8094 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8145 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8146 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8154 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8188 | 89 | — | 0120-giac-3.js |
| functionOfX | 8280 | 8 | — | 0120-giac-3.js |
| outerParens | 8289 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8308 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8367 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8377 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8387 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8400 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8404 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8416 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8427 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8430 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8450 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8456 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8457 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8464 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8491 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8511 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8624 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8666 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8855 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8920 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8952 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8972 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10084 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10096 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10119 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10122 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10126 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10143 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10144 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10156 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10167 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10229 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10268 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10383 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10425 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10432 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10433 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10446 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10447 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10448 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10454 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10480 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10488 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10554 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10596 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10605 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10614 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10623 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10633 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10647 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10663 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10668 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10680 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10681 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10682 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10684 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10687 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10694 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10706 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10707 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10709 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10718 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10721 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10732 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10733 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10750 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10765 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10766 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10768 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10815 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10833 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10841 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10862 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10863 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10874 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10887 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10921 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10935 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11089 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11098 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11116 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11125 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11146 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11152 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11173 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11179 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11189 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11204 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11236 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11241 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11280 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11299 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11343 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11410 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11418 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11438 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11443 | 14 | — | 0160-examples.js |
| runStarter | 11457 | 6 | nextOpts | 0160-examples.js |
| useExample | 11605 | 5 | — | 0160-examples.js |
| openExamples | 11610 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11644 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11679 | 7 | — | 0170-catalogs.js |
| catName | 11723 | 1 | — | 0170-catalogs.js |
| openCatalog | 11842 | 73 | — | 0170-catalogs.js |
| catalogRow | 11915 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11948 | 11 | — | 0170-catalogs.js |
| useItem | 11959 | 5 | — | 0170-catalogs.js |
| unitText | 12001 | 5 | — | 0170-catalogs.js |
| loadSugData | 12006 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12013 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12041 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12057 | 15 | — | 0170-catalogs.js |
| unitsIn | 12074 | 14 | — | 0170-catalogs.js |
| unitNote | 12088 | 1 | — | 0170-catalogs.js |
| conversionChips | 12090 | 13 | — | 0170-catalogs.js |
| nameChips | 12105 | 40 | — | 0170-catalogs.js |
| unitCategory | 12146 | 4 | — | 0170-catalogs.js |
| showSuggest | 12150 | 11 | — | 0170-catalogs.js |
| applySuggest | 12162 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12183 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12223 | 62 | — | 0170-catalogs.js |
| argContext | 12290 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12308 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12343 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12371 | 1 | — | 0180-plot.js |
| topParts | 12373 | 12 | — | 0180-plot.js |
| topEquals | 12386 | 9 | — | 0180-plot.js |
| lineItems | 12398 | 28 | — | 0180-plot.js |
| equal2dKey | 12430 | 1 | — | 0180-plot.js |
| equal2dFor | 12431 | 9 | — | 0180-plot.js |
| plotItems | 12440 | 7 | — | 0180-plot.js |
| itemDefines | 12450 | 1 | — | 0180-plot.js |
| boxKind | 12464 | 1 | — | 0180-plot.js |
| tRange | 12466 | 1 | — | 0180-plot.js |
| sampleCurve | 12468 | 27 | — | 0180-plot.js |
| marchCells | 12497 | 48 | — | 0180-plot.js |
| gridAxis | 12545 | 1 | — | 0180-plot.js |
| computeImplicit | 12547 | 50 | — | 0180-plot.js |
| implicitWindow | 12598 | 8 | — | 0180-plot.js |
| shownExpr | 12609 | 1 | — | 0180-plot.js |
| setItems | 12610 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12650 | 1 | — | 0190-sliders.js |
| sliderLetters | 12652 | 13 | — | 0190-sliders.js |
| withSliders | 12666 | 4 | — | 0190-sliders.js |
| sliderOf | 12673 | 9 | — | 0190-sliders.js |
| sliderSet | 12682 | 5 | — | 0190-sliders.js |
| sliderNum | 12688 | 5 | — | 0190-sliders.js |
| sliderValues | 12693 | 5 | — | 0190-sliders.js |
| sliderShown | 12698 | 1 | — | 0190-sliders.js |
| sliderBox | 12701 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12827 | 22 | — | 0190-sliders.js |
| sliderGif | 12851 | 39 | — | 0190-sliders.js |
| frameWithBand | 12891 | 12 | — | 0190-sliders.js |
| closedCurve | 12905 | 6 | — | 0190-sliders.js |
| selfCrossings | 12917 | 35 | — | 0190-sliders.js |
| crossesItself | 12952 | 38 | — | 0190-sliders.js |
| overlapShare | 12993 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13029 | 1 | — | 0190-sliders.js |
| curveValue | 13030 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13044 | 23 | — | 0190-sliders.js |
| computeCurves | 13067 | 9 | — | 0190-sliders.js |
| curvesBox | 13077 | 8 | — | 0190-sliders.js |
| drawCurves | 13085 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13105 | 10 | — | 0190-sliders.js |
| openPlot | 13115 | 197 | — | 0190-sliders.js |
| openPlotWith | 13320 | 30 | — | 0190-sliders.js |
| askEngine | 13356 | 4 | — | 0190-sliders.js |
| numValue | 13364 | 4 | — | 0190-sliders.js |
| exactText | 13369 | 4 | — | 0190-sliders.js |
| applyPending | 13374 | 45 | — | 0190-sliders.js |
| compute | 13419 | 92 | — | 0190-sliders.js |
| autoView | 13511 | 50 | — | 0190-sliders.js |
| ctlRoom | 13562 | 4 | — | 0190-sliders.js |
| withoutRoom | 13567 | 5 | — | 0190-sliders.js |
| gifRoom | 13573 | 5 | — | 0190-sliders.js |
| niceStep | 13578 | 6 | — | 0190-sliders.js |
| engineNum | 13585 | 3 | — | 0190-sliders.js |
| fmt | 13589 | 7 | — | 0190-sliders.js |
| gridValues | 13598 | 8 | — | 0190-sliders.js |
| viewOk | 13607 | 4 | — | 0190-sliders.js |
| draw | 13611 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13722 | 27 | — | 0190-sliders.js |
| shortValue | 13751 | 10 | — | 0190-sliders.js |
| zoom | 13761 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13792 | 134 | — | 0190-sliders.js |
| showPoint | 13926 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13952 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14001 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14002 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14007 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14023 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14027 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14028 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14043 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14070 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14080 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14101 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14153 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14157 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14158 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14160 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14169 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14180 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14191 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14202 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14226 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14239 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14260 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14267 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14274 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14293 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14311 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14313 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14326 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14353 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14355 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14360 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14373 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14383 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14402 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14425 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14431 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14438 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14457 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14483 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14495 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14508 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14515 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14516 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14518 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14519 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14525 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14542 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14569 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14637 | 56 | — | 0230-area.js |
| syncAreaBox | 14694 | 8 | — | 0230-area.js |
| setAreaOpen | 14704 | 11 | — | 0230-area.js |
| revToggled | 14717 | 11 | — | 0230-area.js |
| revFailed | 14736 | 6 | — | 0230-area.js |
| revLit | 14742 | 1 | — | 0230-area.js |
| revTo3d | 14743 | 25 | — | 0230-area.js |
| revHint | 14770 | 5 | — | 0230-area.js |
| revReady | 14777 | 7 | — | 0230-area.js |
| buildShapes | 14788 | 27 | — | 0230-area.js |
| buildShapes2d | 14815 | 1 | — | 0230-area.js |
| drawShape2d | 14818 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14829 | 19 | — | 0230-area.js |
| areaG | 14848 | 1 | — | 0230-area.js |
| areaTyped | 14852 | 1 | — | 0230-area.js |
| areaPairChanged | 14853 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14920 | 16 | — | 0230-area.js |
| findCrossings | 14938 | 32 | — | 0230-area.js |
| niceNumber | 14972 | 14 | — | 0230-area.js |
| short | 14986 | 1 | — | 0230-area.js |
| numberPart | 14988 | 4 | — | 0230-area.js |
| splitRoots | 14993 | 8 | — | 0230-area.js |
| computeArea | 15004 | 10 | — | 0230-area.js |
| areaKey | 15015 | 4 | — | 0230-area.js |
| showAreaMode | 15019 | 7 | — | 0230-area.js |
| setAreaMode | 15026 | 11 | — | 0230-area.js |
| revealArea | 15038 | 9 | — | 0230-area.js |
| computeAreaOnly | 15048 | 72 | — | 0230-area.js |
| numberPartVec | 15120 | 1 | — | 0230-area.js |
| seriesY | 15123 | 11 | — | 0230-area.js |
| drawArea | 15134 | 88 | — | 0230-area.js |
| fmtK | 15223 | 5 | — | 0230-area.js |
| revState | 15229 | 4 | — | 0230-area.js |
| revUndoable | 15233 | 12 | — | 0230-area.js |
| revRestore | 15245 | 7 | — | 0230-area.js |
| revOpen | 15253 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15272 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15273 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15275 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15280 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15290 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15293 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15306 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15340 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15347 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15355 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15375 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15385 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15389 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15444 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15446 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15584 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15611 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15691 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15835 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15867 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15880 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15896 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15897 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15899 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15911 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15924 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15931 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15935 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15946 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16152 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16169 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16335 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16353 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16356 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16380 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16400 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16407 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16432 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16445 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16511 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16625 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16660 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16673 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16703 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16725 | 1 | — | 0260-volume.js |
| shapeTo3d | 16727 | 7 | — | 0260-volume.js |
| buildVolume3d | 16734 | 143 | — | 0260-volume.js |
| volumeAuto | 16879 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16891 | 6 | — | 0260-volume.js |
| drawSphere | 16899 | 25 | — | 0260-volume.js |
| clearVolume | 16925 | 8 | — | 0260-volume.js |
| setVolumeShade | 16935 | 15 | — | 0260-volume.js |
| solidNow | 16958 | 7 | — | 0260-volume.js |
| showSolidValues | 16965 | 17 | — | 0260-volume.js |
| solidRefresh | 16983 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16988 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16995 | 30 | — | 0260-volume.js |
| volumeSetup | 17026 | 10 | — | 0260-volume.js |
| realRegion | 17046 | 9 | — | 0260-volume.js |
| findRealRegion | 17055 | 58 | — | 0260-volume.js |
| signChanges | 17114 | 9 | — | 0260-volume.js |
| polar | 17123 | 1 | — | 0260-volume.js |
| regionExpr | 17126 | 6 | — | 0260-volume.js |
| regionNumeric | 17134 | 10 | — | 0260-volume.js |
| regionDigits | 17145 | 1 | — | 0260-volume.js |
| regionExact | 17151 | 1 | — | 0260-volume.js |
| regionIntegral | 17154 | 9 | — | 0260-volume.js |
| aboutValue | 17164 | 1 | — | 0260-volume.js |
| computeVolume | 17167 | 32 | — | 0260-volume.js |
| encOffer | 17202 | 9 | — | 0260-volume.js |
| computeSurface | 17213 | 64 | — | 0260-volume.js |
| encD | 17300 | 1 | — | 0260-volume.js |
| encGrid | 17302 | 5 | — | 0260-volume.js |
| encParts | 17308 | 22 | — | 0260-volume.js |
| encEdge | 17332 | 14 | — | 0260-volume.js |
| nearSimples | 17347 | 12 | — | 0260-volume.js |
| nearSimple | 17359 | 1 | — | 0260-volume.js |
| shiftSq | 17361 | 1 | — | 0260-volume.js |
| encValues | 17363 | 1 | — | 0260-volume.js |
| encRound | 17365 | 39 | — | 0260-volume.js |
| encRect | 17406 | 33 | — | 0260-volume.js |
| encSum | 17441 | 28 | — | 0260-volume.js |
| encNumeric | 17471 | 6 | — | 0260-volume.js |
| encText | 17478 | 12 | — | 0260-volume.js |
| encExpr | 17492 | 13 | — | 0260-volume.js |
| encIntegral | 17507 | 20 | — | 0260-volume.js |
| encRegion | 17530 | 34 | — | 0260-volume.js |
| computeEnclosed | 17565 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17655 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17656 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17670 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17687 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17689 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17788 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17860 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17877 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17877 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17879 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17886 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17901 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17909 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17915 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17949 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17959 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17971 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18055 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18061 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18079 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18152 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18154 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18163 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18188 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18219 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18285 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18305 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18318 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18329 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18330 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18336 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18386 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18387 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18393 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18417 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18426 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18457 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18464 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18467 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18474 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18492 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18496 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18519 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18526 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18531 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18532 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18712 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18725 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18775 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18783 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18799 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18833 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18851 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18852 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18859 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18865 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18877 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18882 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18897 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18916 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18937 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18987 | 10 | — | 0290-3d-plot-1.js |
| labText | 18998 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19001 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19002 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19013 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19028 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19033 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19052 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19067 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19096 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19098 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19100 | 1 | — | 0290-3d-plot-1.js |
| digits | 19102 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19112 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19116 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19123 | 29 | — | 0290-3d-plot-1.js |
| digText | 19153 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19162 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19164 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19166 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19170 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19182 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19262 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19271 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19287 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19294 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19463 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19490 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19519 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19540 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19552 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19565 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19578 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19638 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19641 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19670 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19748 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19779 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19821 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19867 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19874 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19880 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19889 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19894 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19900 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19901 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19902 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19906 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19907 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19908 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19916 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19968 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19992 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20049 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20079 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20110 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20134 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20141 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20196 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20203 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20414 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20433 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20476 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20479 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20480 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20482 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20486 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20492 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20607 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20655 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20675 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20810 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20823 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20880 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21001 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21166 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21209 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21409 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21430 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21432 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21443 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21462 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21493 | 1 | — | 0310-3d-plot-3.js |
| pp | 21495 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21498 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21505 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21515 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21522 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21560 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21600 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21608 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21615 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21645 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21647 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21654 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21671 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21685 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21760 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21875 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21945 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21974 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22027 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22052 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22111 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22123 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22375 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22379 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23162 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23175 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23196 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23227 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23447 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23448 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23450 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23459 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23460 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23462 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23465 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23466 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23472 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23483 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23484 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23497 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23530 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23542 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23562 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23585 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23609 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23630 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23645 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23665 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23690 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23700 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23723 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23752 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24276 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24282 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24284 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24303 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24361 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24365 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24371 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24379 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24391 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24593 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24596 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24599 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24600 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24601 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24627 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24634 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24646 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24655 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24675 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24698 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24704 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24708 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24727 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24765 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24809 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24843 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24845 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24846 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24852 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24854 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24866 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24879 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24891 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24902 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24921 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24934 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24956 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24963 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24975 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24980 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25025 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25053 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25068 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25105 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25173 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25384 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25409 | 14 | — | 0380-user-definitions.js |
| noteNames | 25424 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25440 | 26 | — | 0380-user-definitions.js |
| renameDef | 25470 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25479 | 1 | — | 0380-user-definitions.js |
| openDefs | 25480 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25627 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25635 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25654 | 9 | — | 0390-exchange-rates.js |
| openRates | 25663 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25697 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25707 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25708 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25717 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25728 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25738 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25782 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25802 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25813 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25826 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25839 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25840 | 28 | — | 0400-history-search-selection.js |
| selKey | 25873 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25874 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25898 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25923 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25931 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25959 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25967 | 12 | — | 0400-history-search-selection.js |
| selMore | 25979 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26052 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26057 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26069 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26070 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26086 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26095 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26120 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26145 | 12 | — | 0410-memory-keys.js |
| showMemory | 26157 | 6 | — | 0410-memory-keys.js |
| memOp | 26169 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26186 | 3 | — | 0410-memory-keys.js |
| memAdd | 26189 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26239 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26256 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26266 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26272 | 5 | — | 0420-what-is-new.js |
| closeNews | 26279 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26280 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26325 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26348 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26349 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26352 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26363 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26365 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26394 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26404 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26409 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26418 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26468 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26470 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26486 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26495 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26504 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26522 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26544 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26562 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26571 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26588 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26591 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26597 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26606 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26616 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26627 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26650 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26671 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26672 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26686 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26692 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26698 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26713 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26817 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26824 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26852 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26858 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26867 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26874 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26883 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26888 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26893 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26894 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26895 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26904 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26909 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26920 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26927 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26951 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26954 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26971 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27002 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27009 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27012 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27015 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27019 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27030 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27049 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27264 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27282 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27284 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27292 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27295 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27304 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27311 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27318 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27346 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27347 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27351 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27363 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27377 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27439 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27472 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27561 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27574 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27607 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27670 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27672 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27708 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27715 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27717 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27718 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27720 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27720 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27721 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27725 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27726 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27729 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27733 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27733 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27735 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27736 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27737 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27739 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27741 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27754 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27760 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27763 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27764 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27768 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27829 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27839 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27849 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27952 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28027 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28077 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28150 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28190 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28195 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28201 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28259 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28266 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28268 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28288 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28289 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28290 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28292 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28296 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28342 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28357 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28361 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28367 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28373 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28419 | 1 | — | 0450-conversion.js |
| fuelFrom | 28420 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28423 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28442 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28444 | 5 | — | 0460-statistics-1.js |
| statNum | 28450 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28465 | 5 | — | 0460-statistics-1.js |
| statVal | 28474 | 4 | — | 0460-statistics-1.js |
| statPlain | 28486 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28497 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28509 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28521 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28534 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28541 | 4 | — | 0460-statistics-1.js |
| statMedian | 28551 | 1 | — | 0460-statistics-1.js |
| statSum | 28555 | 5 | — | 0460-statistics-1.js |
| statOne | 28561 | 17 | — | 0460-statistics-1.js |
| allSame | 28581 | 1 | — | 0460-statistics-1.js |
| statLine | 28584 | 17 | — | 0460-statistics-1.js |
| statR2 | 28603 | 10 | — | 0460-statistics-1.js |
| statModels | 28614 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28733 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28743 | 14 | — | 0460-statistics-1.js |
| slipKey | 28785 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28787 | 155 | — | 0460-statistics-1.js |
| importDecode | 28957 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28974 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28995 | 7 | — | 0460-statistics-1.js |
| importParse | 29003 | 33 | — | 0460-statistics-1.js |
| importFailText | 29036 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29047 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29062 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29137 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29161 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29167 | 2 | — | 0460-statistics-1.js |
| noteWord | 29170 | 1 | — | 0460-statistics-1.js |
| noteUses | 29172 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29186 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29849 | 9 | — | 0460-statistics-1.js |
| DISTS | 29859 | 7 | — | 0460-statistics-1.js |
| distCheck | 29868 | 7 | — | 0460-statistics-1.js |
| distPdf | 29876 | 14 | — | 0460-statistics-1.js |
| distMoments | 29911 | 7 | — | 0470-statistics-2.js |
| distRange | 29918 | 8 | — | 0470-statistics-2.js |
| distExpr | 29932 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29949 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29992 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30020 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30036 | 8 | — | 0470-statistics-2.js |
| tickNum | 30044 | 1 | — | 0470-statistics-2.js |
| binStep | 30048 | 10 | — | 0470-statistics-2.js |
| statPoly | 30059 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30080 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30082 | 1 | — | 0470-statistics-2.js |
| statsNow | 30088 | 1 | — | 0470-statistics-2.js |
| statsWith | 30095 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30107 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30130 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30144 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30881 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31246 | 1 | — | 0480-tools-1.js |
| toolMatches | 31247 | 6 | — | 0480-tools-1.js |
| toolTexts | 31258 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31271 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31280 | 4 | — | 0480-tools-1.js |
| toolMoment | 31289 | 1 | — | 0480-tools-1.js |
| toolCopy | 31290 | 1 | — | 0480-tools-1.js |
| toolKeep | 31291 | 1 | — | 0480-tools-1.js |
| toolMemo | 31293 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31294 | 1 | — | 0480-tools-1.js |
| itApi | 31295 | 8 | — | 0480-tools-1.js |
| loadCAD | 31304 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31310 | 4 | — | 0480-tools-1.js |
| cadApi | 31314 | 12 | — | 0480-tools-1.js |
| openCAD | 31326 | 4 | — | 0480-tools-1.js |
| pickCad | 31332 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31357 | 8 | — | 0480-tools-1.js |
| cadArrived | 31365 | 26 | — | 0480-tools-1.js |
| loadAR | 31392 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31395 | 4 | — | 0480-tools-1.js |
| arApi | 31401 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31408 | 3 | — | 0480-tools-1.js |
| loadTech | 31414 | 4 | — | 0480-tools-1.js |
| jsonOf | 31418 | 1 | — | 0480-tools-1.js |
| techApi | 31419 | 23 | — | 0480-tools-1.js |
| openTech | 31442 | 3 | — | 0480-tools-1.js |
| addToolLine | 31447 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31460 | 1 | — | 0480-tools-1.js |
| itKindOf | 31465 | 15 | — | 0480-tools-1.js |
| itWork | 31480 | 4 | — | 0480-tools-1.js |
| itPreview | 31485 | 8 | — | 0480-tools-1.js |
| itCommit | 31494 | 8 | — | 0480-tools-1.js |
| updateItBand | 31505 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31521 | 3 | — | 0480-tools-1.js |
| useTool | 31524 | 11 | — | 0480-tools-1.js |
| toolRow | 31535 | 5 | — | 0480-tools-1.js |
| openTools | 31540 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31583 | 2 | — | 0480-tools-1.js |
| PV | 31586 | 23 | — | 0480-tools-1.js |
| PHYS | 31611 | 144 | — | 0480-tools-1.js |
| sigDigits | 31756 | 8 | — | 0480-tools-1.js |
| sigRound | 31766 | 13 | — | 0480-tools-1.js |
| unitShow | 31780 | 1 | — | 0480-tools-1.js |
| supNum | 31781 | 1 | — | 0480-tools-1.js |
| unitDim | 31784 | 8 | — | 0480-tools-1.js |
| physValue | 31794 | 11 | — | 0480-tools-1.js |
| physParse | 31806 | 6 | — | 0480-tools-1.js |
| physSolve | 31813 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31853 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32052 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32053 | 1 | — | 0480-tools-1.js |
| prRng | 32056 | 5 | — | 0480-tools-1.js |
| prGcd | 32061 | 1 | — | 0480-tools-1.js |
| prQ | 32062 | 1 | — | 0480-tools-1.js |
| prQtext | 32063 | 1 | — | 0480-tools-1.js |
| prPoly | 32066 | 9 | — | 0480-tools-1.js |
| prMake | 32076 | 75 | — | 0480-tools-1.js |
| prSteps | 32152 | 1 | — | 0480-tools-1.js |
| prAsk | 32153 | 6 | — | 0480-tools-1.js |
| prAnswer | 32160 | 8 | — | 0480-tools-1.js |
| prParts | 32169 | 7 | — | 0480-tools-1.js |
| prJudge | 32177 | 23 | — | 0480-tools-1.js |
| prHint | 32201 | 11 | — | 0480-tools-1.js |
| prRedo | 32212 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32213 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32214 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32218 | 2 | — | 0480-tools-1.js |
| prIsIT | 32220 | 1 | — | 0480-tools-1.js |
| prSub | 32221 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32222 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32223 | 76 | — | 0480-tools-1.js |
| prAskIT | 32299 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32325 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32337 | 18 | — | 0480-tools-1.js |
| prHintIT | 32356 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32384 | 32 | — | 0480-tools-1.js |
| itGoName | 32532 | 6 | — | 0490-tools-2.js |
| itGo | 32538 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32543 | 23 | — | 0490-tools-2.js |
| openITIndex | 32566 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32580 | 13 | — | 0490-tools-2.js |
| prPrint | 32593 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32603 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32713 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32797 | 1 | — | 0490-tools-2.js |
| cardOf | 32806 | 1 | — | 0490-tools-2.js |
| levelName | 32807 | 1 | — | 0490-tools-2.js |
| openLearn | 32808 | 30 | — | 0490-tools-2.js |
| cardGraph | 32839 | 34 | — | 0490-tools-2.js |
| cardExample | 32876 | 18 | — | 0490-tools-2.js |
| cardSection | 32894 | 1 | — | 0490-tools-2.js |
| symLearned | 32911 | 1 | — | 0490-tools-2.js |
| symDictInto | 32912 | 26 | — | 0490-tools-2.js |
| symExample | 32940 | 5 | — | 0490-tools-2.js |
| symSlider | 32946 | 25 | — | 0490-tools-2.js |
| openSymCard | 32972 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32999 | 33 | — | 0490-tools-2.js |
| openCard | 33033 | 34 | — | 0490-tools-2.js |
| autoArgs | 33068 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33078 | 27 | — | 0490-tools-2.js |
| keyWhere | 33109 | 8 | — | 0490-tools-2.js |
| howShown | 33117 | 1 | — | 0490-tools-2.js |
| howGo | 33118 | 1 | — | 0490-tools-2.js |
| howRow | 33119 | 9 | — | 0490-tools-2.js |
| cardForLine | 33129 | 24 | — | 0490-tools-2.js |
| cardKeys | 33154 | 1 | — | 0490-tools-2.js |
| cardHow | 33159 | 7 | — | 0490-tools-2.js |
| lsE | 33167 | 1 | — | 0490-tools-2.js |
| lsS | 33168 | 1 | — | 0490-tools-2.js |
| lessonFill | 33179 | 10 | — | 0490-tools-2.js |
| prHow | 33190 | 1 | — | 0490-tools-2.js |
| unitSheet | 33193 | 10 | — | 0490-tools-2.js |
| newestLine | 33206 | 1 | — | 0490-tools-2.js |
| openToolId | 33207 | 1 | — | 0490-tools-2.js |
| open3dTry | 33208 | 7 | — | 0490-tools-2.js |
| needLine | 33215 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33216 | 36 | — | 0490-tools-2.js |
| openAppCard | 33252 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33271 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33276 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33284 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33296 | 8 | — | 0500-lists.js |
| openLists | 33304 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33314 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33373 | 2 | — | 0510-result-actions.js |
| copyActs | 33375 | 1 | — | 0510-result-actions.js |
| valueSheet | 33376 | 6 | — | 0510-result-actions.js |
| resultSheet | 33384 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33398 | 7 | — | 0510-result-actions.js |
| keepResult | 33410 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33577 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33779 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33815 | 10 | — | 0520-settings.js |
| fitBar | 33831 | 8 | — | 0520-settings.js |
| fitEntry | 33849 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33865 | 10 | — | 0520-settings.js |
| precisionSheet | 33876 | 14 | — | 0520-settings.js |
| cycle | 33890 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33916 | 5 | — | 0530-about.js |
| shareApp | 33922 | 6 | — | 0530-about.js |
| sendFeedback | 33930 | 9 | — | 0530-about.js |
| openAbout | 33939 | 51 | — | 0530-about.js |
| loadLicenses | 33991 | 10 | — | 0530-about.js |
| openLicenses | 34001 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34031 | 1 | — | 0540-pro.js |
| proPrompt | 34037 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34074 | 5 | — | 0540-pro.js |
| openTerms | 34082 | 1 | — | 0540-pro.js |
| cautionLine | 34088 | 4 | — | 0540-pro.js |
| joinSentences | 34093 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34098 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34110 | 1 | — | 0540-pro.js |
| PRO_LINE | 34112 | 24 | — | 0540-pro.js |
| PRO_INFO | 34137 | 32 | — | 0540-pro.js |
| proFeatures | 34173 | 7 | — | 0540-pro.js |
| proIco | 34203 | 6 | — | 0540-pro.js |
| freeFeatures | 34210 | 6 | — | 0540-pro.js |
| openPro | 34216 | 7 | — | 0540-pro.js |
| proStrip | 34227 | 18 | — | 0540-pro.js |
| fillPro | 34245 | 78 | — | 0540-pro.js |
| buyPro | 34323 | 4 | — | 0540-pro.js |
| restorePro | 34327 | 5 | — | 0540-pro.js |
| proChanged | 34333 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34349 | 30 | — | 0550-export.js |
| plainNumber | 34384 | 4 | — | 0550-export.js |
| clearHistImport | 34396 | 4 | histImport | 0550-export.js |
| importHistory | 34400 | 6 | histImport | 0550-export.js |
| csvContext | 34421 | 6 | — | 0550-export.js |
| readContext | 34427 | 13 | — | 0550-export.js |
| mapSnapshot | 34440 | 1 | — | 0550-export.js |
| fitFormOk | 34445 | 1 | — | 0550-export.js |
| histArith | 34451 | 28 | — | 0550-export.js |
| histValueOk | 34479 | 1 | — | 0550-export.js |
| histDec | 34487 | 1 | — | 0550-export.js |
| histKindCell | 34495 | 1 | — | 0550-export.js |
| histValueCell | 34502 | 1 | — | 0550-export.js |
| histSolFits | 34505 | 9 | — | 0550-export.js |
| histValueFits | 34517 | 21 | — | 0550-export.js |
| histToolFromFile | 34542 | 15 | — | 0550-export.js |
| histKeyExpr | 34558 | 1 | — | 0550-export.js |
| histFromComma | 34560 | 7 | — | 0550-export.js |
| histFromFile | 34571 | 6 | — | 0550-export.js |
| histExprFromFile | 34580 | 4 | — | 0550-export.js |
| histMinute | 34586 | 1 | — | 0550-export.js |
| histFileSame | 34599 | 23 | — | 0550-export.js |
| histAnswerKey | 34625 | 6 | — | 0550-export.js |
| histSameLine | 34634 | 2 | — | 0550-export.js |
| renumberRead | 34640 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34655 | 6 | — | 0550-export.js |
| parseHistoryFile | 34662 | 91 | — | 0550-export.js |
| histCsvKey | 34778 | 1 | — | 0550-export.js |
| readHistoryFile | 34787 | 85 | histPinned | 0550-export.js |
| historyFileText | 34876 | 1 | — | 0550-export.js |
| exportHistory | 34879 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34910 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34915 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34923 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34933 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34939 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34948 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34966 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34996 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35019 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35026 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35061 | 7 | — | 0570-back-pause.js |
| resetKeys | 35072 | 5 | — | 0570-back-pause.js |
| resetSheet | 35077 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35102 | 12 | — | 0570-back-pause.js |
| undoReady | 35116 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35120 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35122 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35125 | 7 | — | 0570-back-pause.js |
| resetAll | 35132 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35162 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35168 | 10 | — | 0570-back-pause.js |
| resetUndo | 35178 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35238 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35247 | 4 | — | 0570-back-pause.js |
| plainObj | 35251 | 1 | — | 0570-back-pause.js |
| keptInner | 35253 | 1 | — | 0570-back-pause.js |
| nameOk | 35255 | 1 | — | 0570-back-pause.js |
| textOk | 35256 | 1 | — | 0570-back-pause.js |
| defVarOk | 35257 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35258 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35261 | 2 | — | 0570-back-pause.js |
| backupValue | 35264 | 53 | — | 0570-back-pause.js |
| backupCheck | 35320 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35369 | 4 | — | 0570-back-pause.js |
| utf8Size | 35394 | 10 | — | 0570-back-pause.js |
| megabytes | 35404 | 1 | — | 0570-back-pause.js |
| groupedInt | 35405 | 1 | — | 0570-back-pause.js |
| backupOver | 35407 | 35 | — | 0570-back-pause.js |
| backupData | 35443 | 23 | — | 0570-back-pause.js |
| backupExport | 35466 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35503 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35517 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35535 | 13 | — | 0570-back-pause.js |
| backupArrived | 35549 | 7 | — | 0570-back-pause.js |
| backupSheet | 35557 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35587 | 12 | — | 0570-back-pause.js |
| backupApply | 35599 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35647 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35648 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35681 | 3 | — | 0580-boot.js |
| activeSkin | 35684 | 1 | — | 0580-boot.js |
| skinFace | 35686 | 6 | — | 0580-boot.js |
| openSettingAt | 35693 | 8 | — | 0580-boot.js |
| openThemes | 35702 | 5 | — | 0580-boot.js |
| closeSkinTip | 35712 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35713 | 21 | skinTip | 0580-boot.js |
| tellBars | 35737 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35747 | 7 | — | 0580-boot.js |
| addKeyHint | 35755 | 4 | — | 0580-boot.js |
| syncKeyHints | 35759 | 6 | — | 0580-boot.js |
| fitKeyHints | 35767 | 13 | — | 0580-boot.js |
| applyTheme | 35781 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35812 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35836 | 20 | — | 0580-boot.js |
| chooseLanguage | 35859 | 5 | — | 0580-boot.js |
| langAutoLabel | 35865 | 5 | — | 0580-boot.js |
| langAutoNote | 35870 | 1 | — | 0580-boot.js |
| setLanguage | 35871 | 25 | — | 0580-boot.js |
| boot | 35920 | 28 | — | 0580-boot.js |
| startupMark | 35953 | 8 | — | 0580-boot.js |
| startEngine | 35961 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
