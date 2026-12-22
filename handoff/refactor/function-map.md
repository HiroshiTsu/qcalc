# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,249、ページの関数の一番上の関数 1,586、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22524 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30304 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29339 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23899 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22268 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5105 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27198 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25320 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16088 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33763 | 202 | settings | 0520-settings.js |
| openPlot | 13244 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21354 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24538 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32037 | 193 | tools | 0480-tools-1.js |
| openWhole | 8738 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18674 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20348 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19439 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16311 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21146 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31041 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28939 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11028 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25627 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31795 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16876 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15833 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15588 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13921 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20820 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11190 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1538 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2529 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27431 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1410 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10478 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1545 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2035 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2270 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25800 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7878 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2494 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25928 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29212 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1542 | 46 | 2 | keepLine, releaseKept |
| histSel | 1518 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1547 | 7 | 2 | liveCell, liveCellOff |
| page | 1829 | 7 | 2 | setPage, settingsChanged |
| sugData | 12101 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35877 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1518 | 4 | 2 | closeNews, showNews |
| memory | 1520 | 4 | 2 | memAdd, memOp |
| fromBand | 1548 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5082 | 3 | 2 | commit, commitWork |
| stopping | 5082 | 3 | 2 | commit, commitWork |
| skinTip | 35942 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1518 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1547 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1618 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1546 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5082 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11561 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12101 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34580 | 1 | 2 | clearHistImport, importHistory |
| S | 699 | 79 | 1 | openSettings |
| NF | 770 | 45 | 1 | applyNumFmt |
| commaMode | 770 | 36 | 1 | applyNumFmt |
| engineReady | 3097 | 11 | 1 | startEngine |
| ansNos | 1427 | 8 | 1 | setAnsNos |
| PRO | 993 | 6 | 1 | proChanged |
| keysFolded | 2079 | 6 | 1 | foldKeys |
| dualKeys | 2035 | 5 | 1 | applyDualKeys |
| histTouching | 1561 | 4 | 1 | histTouchEnd |
| rpnKeys | 1988 | 4 | 1 | buildKeypad |
| digitsSeen | 26643 | 4 | 1 | digitsMark |
| histReveal | 1551 | 3 | 1 | revealHistLine |
| pinch | 1678 | 3 | 1 | bindPinch |
| engineName | 34093 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1546 | 2 | 1 | showPreview |
| progEl | 2207 | 2 | 1 | progBand |
| previewTimer | 3097 | 2 | 1 | exprChanged |
| busyTimer | 5082 | 2 | 1 | commitWork |
| flashTimer | 5376 | 2 | 1 | flashRecorded |
| heldTimer | 346 | 1 | 1 | heldNote |
| fitScales | 650 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 316 | 1 | — | 0020-helpers.js |
| trf | 319 | 1 | — | 0020-helpers.js |
| debounce | 324 | 1 | — | 0020-helpers.js |
| vibrate | 325 | 1 | — | 0020-helpers.js |
| own | 329 | 1 | — | 0020-helpers.js |
| toast | 334 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 347 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 352 | 4 | — | 0020-helpers.js |
| copyText | 358 | 4 | — | 0020-helpers.js |
| openUrl | 362 | 4 | — | 0020-helpers.js |
| manualLang | 376 | 1 | — | 0020-helpers.js |
| manualUrl | 377 | 1 | — | 0020-helpers.js |
| manualPdf | 378 | 1 | — | 0020-helpers.js |
| loadManual | 379 | 11 | — | 0020-helpers.js |
| openManualWeb | 391 | 4 | — | 0020-helpers.js |
| openManual | 396 | 13 | — | 0020-helpers.js |
| renderManual | 409 | 32 | — | 0020-helpers.js |
| manualGo | 441 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 510 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 628 | 1 | — | 0040-settings.js |
| clampText | 629 | 1 | — | 0040-settings.js |
| textFactor | 630 | 1 | — | 0040-settings.js |
| textScale | 631 | 1 | — | 0040-settings.js |
| histScale | 632 | 1 | — | 0040-settings.js |
| wrapMode | 640 | 1 | — | 0040-settings.js |
| wrapChars | 641 | 1 | — | 0040-settings.js |
| applyWrap | 642 | 5 | — | 0040-settings.js |
| applyTextSize | 651 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 667 | 5 | refitT | 0040-settings.js |
| setTextFactor | 674 | 8 | — | 0040-settings.js |
| saveSettings | 732 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 752 | 4 | — | 0050-number-format.js |
| localeFormat | 759 | 11 | — | 0050-number-format.js |
| groupLike | 777 | 14 | — | 0050-number-format.js |
| applyNumFmt | 792 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 814 | 13 | — | 0050-number-format.js |
| isDigit | 827 | 1 | — | 0050-number-format.js |
| ungroupDots | 833 | 4 | — | 0050-number-format.js |
| toInternal | 837 | 10 | — | 0050-number-format.js |
| toDisplay | 848 | 8 | — | 0050-number-format.js |
| mathSource | 872 | 13 | — | 0050-number-format.js |
| commaMath | 886 | 17 | — | 0050-number-format.js |
| decSign | 904 | 1 | — | 0050-number-format.js |
| digitSpaces | 916 | 21 | — | 0050-number-format.js |
| groupedRun | 940 | 11 | — | 0050-number-format.js |
| formatProblem | 952 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 994 | 8 | — | 0060-pro.js |
| proOffered | 1002 | 1 | — | 0060-pro.js |
| hasPro | 1003 | 1 | — | 0060-pro.js |
| proGate | 1074 | 6 | — | 0060-pro.js |
| maxPrecision | 1080 | 1 | — | 0060-pro.js |
| try3dLeft | 1090 | 4 | — | 0060-pro.js |
| can3d | 1094 | 1 | — | 0060-pro.js |
| may3d | 1096 | 1 | — | 0060-pro.js |
| open3dOk | 1098 | 6 | — | 0060-pro.js |
| startTry3d | 1104 | 6 | — | 0060-pro.js |
| endTry3d | 1111 | 7 | — | 0060-pro.js |
| showTry3d | 1118 | 1 | — | 0060-pro.js |
| trycadLeft | 1123 | 1 | — | 0060-pro.js |
| trycadMark | 1127 | 1 | — | 0060-pro.js |
| trycadWasOn | 1128 | 1 | — | 0060-pro.js |
| cadOk | 1129 | 12 | — | 0060-pro.js |
| endTrycad | 1141 | 6 | — | 0060-pro.js |
| left3d | 1149 | 6 | — | 0060-pro.js |
| reviewApi | 1179 | 4 | — | 0060-pro.js |
| reviewRec | 1183 | 1 | — | 0060-pro.js |
| installTime | 1191 | 6 | — | 0060-pro.js |
| reviewWhy | 1198 | 22 | — | 0060-pro.js |
| reviewMoment | 1221 | 6 | — | 0060-pro.js |
| askReview | 1227 | 6 | — | 0060-pro.js |
| reviewNote | 1233 | 1 | — | 0060-pro.js |
| noteUse | 1239 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1244 | 9 | — | 0060-pro.js |
| reviewDone | 1254 | 7 | — | 0060-pro.js |
| decimalsOnly | 1268 | 1 | — | 0060-pro.js |
| optsFor | 1269 | 4 | — | 0060-pro.js |
| addNotes | 1276 | 4 | — | 0060-pro.js |
| exactBeside | 1283 | 4 | — | 0060-pro.js |
| plainerForms | 1287 | 16 | — | 0060-pro.js |
| engineOpts | 1303 | 7 | — | 0060-pro.js |
| timeLimit | 1317 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1335 | 14 | — | 0070-history.js |
| histLineCheck | 1375 | 16 | — | 0070-history.js |
| validAnsNo | 1391 | 1 | — | 0070-history.js |
| histNoOf | 1409 | 1 | — | 0070-history.js |
| numberLines | 1412 | 6 | histNo | 0070-history.js |
| ansSkip | 1426 | 1 | — | 0070-history.js |
| setAnsNos | 1435 | 4 | ansNos | 0070-history.js |
| ansOf | 1441 | 13 | — | 0070-history.js |
| ansFollowHistory | 1456 | 12 | — | 0070-history.js |
| ansNowIndex | 1469 | 6 | — | 0070-history.js |
| toAsk | 1490 | 1 | — | 0070-history.js |
| askUses | 1491 | 16 | — | 0070-history.js |
| saveHistoryNow | 1508 | 1 | — | 0070-history.js |
| trimHistory | 1511 | 6 | — | 0070-history.js |
| clip | 1523 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1572 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1578 | 1 | — | 0080-elements-1.js |
| histUser | 1579 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1580 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1606 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1621 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1632 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1654 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1660 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1679 | 1 | — | 0080-elements-1.js |
| pinchApply | 1682 | 9 | — | 0080-elements-1.js |
| freezeLong | 1695 | 9 | — | 0080-elements-1.js |
| thawLong | 1704 | 1 | — | 0080-elements-1.js |
| bindPinch | 1705 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1815 | 1 | — | 0080-elements-1.js |
| makeKey | 1854 | 44 | — | 0080-elements-1.js |
| bindPress | 1901 | 26 | — | 0080-elements-1.js |
| openVarPop | 1930 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1944 | 1 | — | 0080-elements-1.js |
| symPage | 1948 | 23 | — | 0080-elements-1.js |
| symFields | 1972 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1989 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2037 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2060 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2061 | 12 | — | 0080-elements-1.js |
| foldKeys | 2080 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2096 | 35 | — | 0080-elements-1.js |
| setPage | 2131 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2144 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2157 | 9 | — | 0080-elements-1.js |
| progOn | 2177 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2178 | 4 | — | 0080-elements-1.js |
| progType | 2183 | 7 | — | 0080-elements-1.js |
| progInt | 2191 | 5 | — | 0080-elements-1.js |
| progParts | 2196 | 11 | — | 0080-elements-1.js |
| progBand | 2208 | 10 | progEl | 0080-elements-1.js |
| progSave | 2218 | 1 | — | 0080-elements-1.js |
| rpnClean | 2234 | 9 | — | 0080-elements-1.js |
| rpnItem | 2244 | 8 | — | 0080-elements-1.js |
| rpnLine | 2253 | 1 | — | 0080-elements-1.js |
| rpnFill | 2255 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2262 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2269 | 1 | — | 0080-elements-1.js |
| rpnSave | 2271 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2272 | 1 | — | 0080-elements-1.js |
| rpnKey | 2276 | 7 | — | 0080-elements-1.js |
| rpnArg | 2286 | 14 | — | 0080-elements-1.js |
| rpnWork | 2303 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2313 | 1 | — | 0080-elements-1.js |
| rpnTake | 2314 | 15 | — | 0080-elements-1.js |
| rpnOp | 2329 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2354 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2365 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2376 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2382 | 7 | — | 0080-elements-1.js |
| rpnShown | 2393 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2406 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2437 | 6 | — | 0080-elements-1.js |
| progRefresh | 2444 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2449 | 37 | — | 0080-elements-1.js |
| offerUndo | 2495 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2500 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2518 | 8 | — | 0080-elements-1.js |
| tgt | 2530 | 1 | — | 0080-elements-1.js |
| targetChanged | 2531 | 1 | — | 0080-elements-1.js |
| boxSelected | 2533 | 1 | — | 0080-elements-1.js |
| insert | 2534 | 32 | — | 0080-elements-1.js |
| naturalKey | 2571 | 17 | — | 0080-elements-1.js |
| naturalMove | 2590 | 11 | — | 0080-elements-1.js |
| mlOn | 2608 | 1 | — | 0080-elements-1.js |
| mlLoad | 2609 | 10 | — | 0080-elements-1.js |
| mlSetup | 2620 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2649 | 1 | — | 0080-elements-1.js |
| mlFromField | 2652 | 12 | — | 0080-elements-1.js |
| mlChanged | 2665 | 12 | — | 0080-elements-1.js |
| mlTidy | 2680 | 5 | — | 0080-elements-1.js |
| mlWords | 2686 | 5 | — | 0080-elements-1.js |
| mlTeX | 2696 | 15 | — | 0080-elements-1.js |
| mlInsert | 2712 | 11 | — | 0080-elements-1.js |
| mlAction | 2724 | 9 | — | 0080-elements-1.js |
| action | 2733 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2823 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2941 | 14 | — | 0080-elements-1.js |
| autosize | 2955 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2977 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2984 | 15 | — | 0080-elements-1.js |
| revealX | 2999 | 15 | — | 0080-elements-1.js |
| focusExpr | 3014 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3032 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3064 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3080 | 7 | — | 0090-elements-2.js |
| normalizeField | 3087 | 7 | — | 0090-elements-2.js |
| noteField | 3104 | 9 | — | 0090-elements-2.js |
| stepField | 3113 | 13 | — | 0090-elements-2.js |
| syncTyping | 3128 | 1 | — | 0090-elements-2.js |
| exprChanged | 3129 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3150 | 1 | — | 0090-elements-2.js |
| updateMathView | 3154 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3184 | 8 | — | 0090-elements-2.js |
| mathMarks | 3195 | 9 | — | 0090-elements-2.js |
| naturalSource | 3207 | 8 | — | 0090-elements-2.js |
| revealAt | 3215 | 10 | — | 0090-elements-2.js |
| revealIn | 3226 | 5 | — | 0090-elements-2.js |
| inputNotes | 3264 | 86 | — | 0090-elements-2.js |
| withNotes | 3351 | 10 | — | 0090-elements-2.js |
| previewFor | 3363 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3389 | 9 | — | 0090-elements-2.js |
| previewRefs | 3401 | 9 | — | 0090-elements-2.js |
| runPreview | 3410 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3445 | 16 | — | 0090-elements-2.js |
| shownText | 3462 | 6 | — | 0090-elements-2.js |
| displayResult | 3468 | 6 | — | 0090-elements-2.js |
| copyResultText | 3476 | 5 | — | 0090-elements-2.js |
| latexOf | 3484 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3518 | 20 | — | 0090-elements-2.js |
| ungroupText | 3540 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3546 | 4 | — | 0090-elements-2.js |
| resultText | 3550 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3561 | 40 | — | 0090-elements-2.js |
| supText | 3614 | 1 | — | 0090-elements-2.js |
| topApprox | 3616 | 13 | — | 0090-elements-2.js |
| resultLines | 3630 | 7 | — | 0090-elements-2.js |
| hasUnits | 3638 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3643 | 7 | — | 0090-elements-2.js |
| numberNodes | 3653 | 41 | — | 0090-elements-2.js |
| plainInto | 3695 | 13 | — | 0090-elements-2.js |
| groupText | 3714 | 14 | — | 0090-elements-2.js |
| mathWords | 3732 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3796 | 8 | — | 0090-elements-2.js |
| mjLoad | 3810 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3830 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3867 | 7 | — | 0090-elements-2.js |
| showResult | 3874 | 20 | — | 0090-elements-2.js |
| showReply | 3894 | 1 | — | 0090-elements-2.js |
| fitLines | 3897 | 27 | — | 0090-elements-2.js |
| mathResult | 3930 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4070 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4071 | 6 | — | 0090-elements-2.js |
| endsOpen | 4078 | 1 | — | 0090-elements-2.js |
| localMessage | 4079 | 13 | — | 0090-elements-2.js |
| sayable | 4100 | 1 | — | 0090-elements-2.js |
| POLE | 4101 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4102 | 1 | — | 0090-elements-2.js |
| typedCall | 4104 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4115 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4128 | 1 | — | 0100-giac-1.js |
| casKind | 4129 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4148 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4160 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4170 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4180 | 10 | — | 0100-giac-1.js |
| casHint | 4191 | 13 | — | 0100-giac-1.js |
| casLoad | 4207 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4211 | 9 | — | 0100-giac-1.js |
| casFailText | 4222 | 1 | — | 0100-giac-1.js |
| casPlain | 4229 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4230 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4235 | 6 | — | 0100-giac-1.js |
| casSame | 4243 | 5 | — | 0100-giac-1.js |
| casNum | 4264 | 6 | — | 0100-giac-1.js |
| casClose | 4272 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4277 | 1 | — | 0100-giac-1.js |
| listOf | 4278 | 1 | — | 0100-giac-1.js |
| casCheck | 4279 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4387 | 5 | — | 0100-giac-1.js |
| casDefinite | 4397 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4449 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4481 | 23 | — | 0100-giac-1.js |
| topSplit | 4505 | 9 | — | 0100-giac-1.js |
| casAngled | 4520 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4526 | 12 | — | 0100-giac-1.js |
| casTry | 4538 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4673 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4692 | 65 | — | 0100-giac-1.js |
| topArgs | 4758 | 10 | — | 0100-giac-1.js |
| engineForm | 4772 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4773 | 77 | — | 0100-giac-1.js |
| exactAgain | 4861 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4872 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4909 | 15 | — | 0100-giac-1.js |
| quantityName | 4924 | 1 | — | 0100-giac-1.js |
| dimText | 4926 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4938 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4943 | 25 | — | 0100-giac-1.js |
| showPreview | 4976 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4988 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4989 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4990 | 36 | — | 0100-giac-1.js |
| inchHint | 5029 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5040 | 1 | — | 0100-giac-1.js |
| symbolNote | 5043 | 20 | — | 0100-giac-1.js |
| inchNote | 5063 | 11 | — | 0100-giac-1.js |
| cutMessage | 5075 | 6 | — | 0100-giac-1.js |
| commit | 5093 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5105 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5370 | 1 | — | 0100-giac-1.js |
| keptStale | 5371 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5373 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5377 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5384 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5428 | 19 | — | 0100-giac-1.js |
| releaseKept | 5449 | 31 | kept | 0100-giac-1.js |
| keptCut | 5485 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5533 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5556 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5566 | 16 | — | 0100-giac-1.js |
| definitionMade | 5582 | 27 | — | 0100-giac-1.js |
| setInput | 5609 | 8 | — | 0100-giac-1.js |
| hasAns | 5623 | 1 | — | 0110-giac-2.js |
| ansResolved | 5624 | 13 | — | 0110-giac-2.js |
| ansAgain | 5642 | 22 | ansLater | 0110-giac-2.js |
| announce | 5687 | 7 | — | 0110-giac-2.js |
| formBoxes | 5720 | 1 | — | 0110-giac-2.js |
| cfRow | 5722 | 1 | — | 0110-giac-2.js |
| cfCol | 5723 | 1 | — | 0110-giac-2.js |
| cfOp | 5724 | 1 | — | 0110-giac-2.js |
| cfBig | 5725 | 1 | — | 0110-giac-2.js |
| cfT | 5726 | 1 | — | 0110-giac-2.js |
| cfLbl | 5727 | 1 | — | 0110-giac-2.js |
| textWidth | 5827 | 1 | — | 0110-giac-2.js |
| cfTeX | 5829 | 1 | — | 0110-giac-2.js |
| renderTeX | 5830 | 4 | — | 0110-giac-2.js |
| scanBox | 5838 | 11 | — | 0110-giac-2.js |
| boxText | 5850 | 5 | — | 0110-giac-2.js |
| isName | 5855 | 1 | — | 0110-giac-2.js |
| asUnknown | 5858 | 5 | — | 0110-giac-2.js |
| formUnknown | 5866 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5868 | 9 | — | 0110-giac-2.js |
| formVar | 5878 | 5 | — | 0110-giac-2.js |
| formValue | 5883 | 10 | — | 0110-giac-2.js |
| eqNames | 5894 | 4 | — | 0110-giac-2.js |
| countEq | 5898 | 1 | — | 0110-giac-2.js |
| formProblems | 5900 | 36 | — | 0110-giac-2.js |
| formMissing | 5937 | 9 | — | 0110-giac-2.js |
| openForm | 5947 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6070 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6132 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6156 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6206 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6210 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6245 | 7 | — | 0110-giac-2.js |
| showCellPos | 6252 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6257 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6285 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6295 | 1 | — | 0110-giac-2.js |
| buildEquations | 6296 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6330 | 2 | — | 0110-giac-2.js |
| removeEquation | 6332 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6343 | 6 | — | 0110-giac-2.js |
| eqSide | 6350 | 5 | — | 0110-giac-2.js |
| solveExpr | 6355 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6369 | 4 | — | 0110-giac-2.js |
| closeForm | 6373 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6385 | 4 | — | 0110-giac-2.js |
| focusBox | 6392 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6401 | 11 | — | 0110-giac-2.js |
| formEnter | 6415 | 17 | — | 0110-giac-2.js |
| formChanged | 6432 | 67 | — | 0110-giac-2.js |
| revealResult | 6503 | 14 | — | 0110-giac-2.js |
| formInsert | 6518 | 17 | — | 0110-giac-2.js |
| formCalculate | 6535 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6568 | 8 | — | 0110-giac-2.js |
| formRestore | 6576 | 8 | — | 0110-giac-2.js |
| formRemember | 6585 | 19 | — | 0110-giac-2.js |
| keepDraft | 6607 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6612 | 5 | — | 0110-giac-2.js |
| formStep | 6618 | 14 | — | 0110-giac-2.js |
| formClear | 6632 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6643 | 23 | — | 0110-giac-2.js |
| matrixCells | 6667 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6677 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6690 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6707 | 11 | — | 0110-giac-2.js |
| pasteValue | 6720 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6728 | 10 | — | 0110-giac-2.js |
| pastedValues | 6739 | 12 | — | 0110-giac-2.js |
| pasteText | 6753 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6759 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6826 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6835 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6864 | 27 | — | 0110-giac-2.js |
| parseBlock | 6891 | 17 | — | 0110-giac-2.js |
| formPaste | 6908 | 42 | — | 0110-giac-2.js |
| splitTop | 6952 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6963 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7006 | 8 | — | 0110-giac-2.js |
| hasX | 7020 | 1 | — | 0110-giac-2.js |
| hasVar | 7021 | 1 | — | 0110-giac-2.js |
| r6 | 7022 | 1 | — | 0110-giac-2.js |
| eqVars | 7023 | 4 | — | 0110-giac-2.js |
| formGraphable | 7027 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7047 | 11 | — | 0110-giac-2.js |
| around | 7058 | 1 | — | 0110-giac-2.js |
| pairText | 7059 | 1 | — | 0110-giac-2.js |
| formGraph | 7060 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7144 | 11 | — | 0120-giac-3.js |
| plotSystem | 7156 | 15 | — | 0120-giac-3.js |
| matrixRows | 7182 | 15 | — | 0120-giac-3.js |
| graphRoute | 7197 | 32 | — | 0120-giac-3.js |
| graphOf | 7229 | 23 | — | 0120-giac-3.js |
| graphLabel | 7253 | 2 | — | 0120-giac-3.js |
| plottable | 7260 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7269 | 1 | — | 0120-giac-3.js |
| beforeClose | 7271 | 4 | — | 0120-giac-3.js |
| selectBox | 7277 | 17 | — | 0120-giac-3.js |
| firstPart | 7296 | 5 | — | 0120-giac-3.js |
| referenceParts | 7314 | 1 | — | 0120-giac-3.js |
| referenceText | 7315 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7316 | 1 | — | 0120-giac-3.js |
| lineRefs | 7318 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7319 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7341 | 16 | — | 0120-giac-3.js |
| rowValue | 7362 | 7 | — | 0120-giac-3.js |
| insertText | 7372 | 7 | — | 0120-giac-3.js |
| wrapValue | 7379 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7393 | 7 | — | 0120-giac-3.js |
| roundHowText | 7401 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7407 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7432 | 4 | — | 0120-giac-3.js |
| halfUlp | 7437 | 5 | — | 0120-giac-3.js |
| keptValue | 7449 | 7 | — | 0120-giac-3.js |
| applyUnc | 7458 | 10 | — | 0120-giac-3.js |
| settlePM | 7472 | 1 | — | 0120-giac-3.js |
| settleUnc | 7477 | 21 | — | 0120-giac-3.js |
| pmRight | 7516 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7517 | 1 | — | 0120-giac-3.js |
| lossKind | 7518 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7533 | 1 | — | 0120-giac-3.js |
| lossFound | 7536 | 17 | — | 0120-giac-3.js |
| settleLoss | 7555 | 31 | — | 0120-giac-3.js |
| lossPreview | 7588 | 6 | — | 0120-giac-3.js |
| decParts | 7596 | 6 | — | 0120-giac-3.js |
| sigDigits | 7603 | 1 | — | 0120-giac-3.js |
| roundSig | 7605 | 12 | — | 0120-giac-3.js |
| decAgree | 7618 | 7 | — | 0120-giac-3.js |
| curPrecision | 7626 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7630 | 1 | — | 0120-giac-3.js |
| ansBack | 7646 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7665 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7668 | 1 | — | 0120-giac-3.js |
| bigTried | 7669 | 1 | — | 0120-giac-3.js |
| hpGet | 7670 | 1 | — | 0120-giac-3.js |
| selUnc | 7674 | 5 | — | 0120-giac-3.js |
| lineUsable | 7680 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7682 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7686 | 5 | — | 0120-giac-3.js |
| refApprox | 7692 | 10 | — | 0120-giac-3.js |
| refineRefs | 7706 | 30 | — | 0120-giac-3.js |
| lineAgain | 7741 | 1 | — | 0120-giac-3.js |
| bigExact | 7742 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7784 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7796 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7802 | 4 | — | 0120-giac-3.js |
| insertResult | 7807 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7845 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7854 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7856 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7862 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7863 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7871 | 1 | — | 0120-giac-3.js |
| renderHistory | 7879 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7918 | 4 | — | 0120-giac-3.js |
| drawOlder | 7922 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7937 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7941 | 12 | — | 0120-giac-3.js |
| historyItem | 7954 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8017 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8043 | 16 | — | 0120-giac-3.js |
| oneItems | 8065 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8066 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8067 | 11 | — | 0120-giac-3.js |
| oneLines | 8078 | 14 | — | 0120-giac-3.js |
| edgeFade | 8094 | 6 | — | 0120-giac-3.js |
| fadeSel | 8104 | 1 | — | 0120-giac-3.js |
| fadesIn | 8105 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8118 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8127 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8153 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8204 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8205 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8213 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8247 | 89 | — | 0120-giac-3.js |
| functionOfX | 8339 | 8 | — | 0120-giac-3.js |
| outerParens | 8348 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8367 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8426 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8436 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8446 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8459 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8463 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8475 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8487 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8490 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8510 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8516 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8517 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8524 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8553 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8554 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8558 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8578 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8691 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8738 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8927 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8992 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9024 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9044 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10156 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10168 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10191 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10194 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10198 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10215 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10220 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10232 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10243 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10305 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10344 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10462 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10504 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10511 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10512 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10525 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10526 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10527 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10533 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10559 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10567 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10633 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10675 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10684 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10693 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10702 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10712 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10726 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10742 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10747 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10759 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10760 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10761 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10763 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10766 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10773 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10785 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10786 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10788 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10797 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10800 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10811 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10812 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10829 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10844 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10858 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10859 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10861 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10908 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10926 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10934 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10955 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10956 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10967 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10980 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11014 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11028 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11182 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11191 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11209 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11218 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11239 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11245 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11266 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11272 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11282 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11297 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11329 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11334 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11373 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11402 | 17 | — | 0150-a-line-of-the.js |
| panel | 11421 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11466 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11533 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11541 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11562 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11567 | 14 | — | 0160-examples.js |
| runStarter | 11581 | 6 | nextOpts | 0160-examples.js |
| useExample | 11731 | 5 | — | 0160-examples.js |
| openExamples | 11736 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11770 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11805 | 7 | — | 0170-catalogs.js |
| catName | 11849 | 1 | — | 0170-catalogs.js |
| openCatalog | 11968 | 73 | — | 0170-catalogs.js |
| catalogRow | 12041 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12074 | 11 | — | 0170-catalogs.js |
| useItem | 12085 | 5 | — | 0170-catalogs.js |
| unitText | 12127 | 5 | — | 0170-catalogs.js |
| loadSugData | 12132 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12139 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12167 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12183 | 15 | — | 0170-catalogs.js |
| unitsIn | 12200 | 14 | — | 0170-catalogs.js |
| unitNote | 12214 | 1 | — | 0170-catalogs.js |
| conversionChips | 12216 | 13 | — | 0170-catalogs.js |
| nameChips | 12231 | 40 | — | 0170-catalogs.js |
| unitCategory | 12272 | 4 | — | 0170-catalogs.js |
| showSuggest | 12276 | 11 | — | 0170-catalogs.js |
| applySuggest | 12288 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12309 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12351 | 62 | — | 0170-catalogs.js |
| argContext | 12418 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12436 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12472 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12500 | 1 | — | 0180-plot.js |
| topParts | 12502 | 12 | — | 0180-plot.js |
| topEquals | 12515 | 9 | — | 0180-plot.js |
| lineItems | 12527 | 28 | — | 0180-plot.js |
| equal2dKey | 12559 | 1 | — | 0180-plot.js |
| equal2dFor | 12560 | 9 | — | 0180-plot.js |
| plotItems | 12569 | 7 | — | 0180-plot.js |
| itemDefines | 12579 | 1 | — | 0180-plot.js |
| boxKind | 12593 | 1 | — | 0180-plot.js |
| tRange | 12595 | 1 | — | 0180-plot.js |
| sampleCurve | 12597 | 27 | — | 0180-plot.js |
| marchCells | 12626 | 48 | — | 0180-plot.js |
| gridAxis | 12674 | 1 | — | 0180-plot.js |
| computeImplicit | 12676 | 50 | — | 0180-plot.js |
| implicitWindow | 12727 | 8 | — | 0180-plot.js |
| shownExpr | 12738 | 1 | — | 0180-plot.js |
| setItems | 12739 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12779 | 1 | — | 0190-sliders.js |
| sliderLetters | 12781 | 13 | — | 0190-sliders.js |
| withSliders | 12795 | 4 | — | 0190-sliders.js |
| sliderOf | 12802 | 9 | — | 0190-sliders.js |
| sliderSet | 12811 | 5 | — | 0190-sliders.js |
| sliderNum | 12817 | 5 | — | 0190-sliders.js |
| sliderValues | 12822 | 5 | — | 0190-sliders.js |
| sliderShown | 12827 | 1 | — | 0190-sliders.js |
| sliderBox | 12830 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12956 | 22 | — | 0190-sliders.js |
| sliderGif | 12980 | 39 | — | 0190-sliders.js |
| frameWithBand | 13020 | 12 | — | 0190-sliders.js |
| closedCurve | 13034 | 6 | — | 0190-sliders.js |
| selfCrossings | 13046 | 35 | — | 0190-sliders.js |
| crossesItself | 13081 | 38 | — | 0190-sliders.js |
| overlapShare | 13122 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13158 | 1 | — | 0190-sliders.js |
| curveValue | 13159 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13173 | 23 | — | 0190-sliders.js |
| computeCurves | 13196 | 9 | — | 0190-sliders.js |
| curvesBox | 13206 | 8 | — | 0190-sliders.js |
| drawCurves | 13214 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13234 | 10 | — | 0190-sliders.js |
| openPlot | 13244 | 197 | — | 0190-sliders.js |
| openPlotWith | 13449 | 30 | — | 0190-sliders.js |
| askEngine | 13485 | 4 | — | 0190-sliders.js |
| numValue | 13493 | 4 | — | 0190-sliders.js |
| exactText | 13498 | 4 | — | 0190-sliders.js |
| applyPending | 13503 | 45 | — | 0190-sliders.js |
| compute | 13548 | 92 | — | 0190-sliders.js |
| autoView | 13640 | 50 | — | 0190-sliders.js |
| ctlRoom | 13691 | 4 | — | 0190-sliders.js |
| withoutRoom | 13696 | 5 | — | 0190-sliders.js |
| gifRoom | 13702 | 5 | — | 0190-sliders.js |
| niceStep | 13707 | 6 | — | 0190-sliders.js |
| engineNum | 13714 | 3 | — | 0190-sliders.js |
| fmt | 13718 | 7 | — | 0190-sliders.js |
| gridValues | 13727 | 8 | — | 0190-sliders.js |
| viewOk | 13736 | 4 | — | 0190-sliders.js |
| draw | 13740 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13851 | 27 | — | 0190-sliders.js |
| shortValue | 13880 | 10 | — | 0190-sliders.js |
| zoom | 13890 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13921 | 134 | — | 0190-sliders.js |
| showPoint | 14055 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14081 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14130 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14131 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14136 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14152 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14156 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14157 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14172 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14199 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14209 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14230 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14289 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14298 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14309 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14320 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14331 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14355 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14368 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14389 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14396 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14403 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14422 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14440 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14442 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14455 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14482 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14484 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14489 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14510 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14512 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14531 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14554 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14560 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14567 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14586 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14612 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14624 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14637 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14644 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14645 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14647 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14648 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14655 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14673 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14700 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14768 | 56 | — | 0230-area.js |
| syncAreaBox | 14825 | 8 | — | 0230-area.js |
| setAreaOpen | 14835 | 11 | — | 0230-area.js |
| revToggled | 14848 | 11 | — | 0230-area.js |
| revFailed | 14867 | 6 | — | 0230-area.js |
| revLit | 14873 | 1 | — | 0230-area.js |
| revTo3d | 14874 | 25 | — | 0230-area.js |
| revHint | 14901 | 13 | — | 0230-area.js |
| revReady | 14916 | 7 | — | 0230-area.js |
| buildShapes | 14927 | 27 | — | 0230-area.js |
| buildShapes2d | 14954 | 1 | — | 0230-area.js |
| drawShape2d | 14957 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14968 | 19 | — | 0230-area.js |
| areaG | 14987 | 1 | — | 0230-area.js |
| areaTyped | 14991 | 1 | — | 0230-area.js |
| areaPairChanged | 14992 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15059 | 16 | — | 0230-area.js |
| findCrossings | 15077 | 32 | — | 0230-area.js |
| niceNumber | 15111 | 14 | — | 0230-area.js |
| short | 15125 | 1 | — | 0230-area.js |
| numberPart | 15127 | 4 | — | 0230-area.js |
| splitRoots | 15132 | 8 | — | 0230-area.js |
| computeArea | 15143 | 10 | — | 0230-area.js |
| areaKey | 15154 | 4 | — | 0230-area.js |
| showAreaMode | 15158 | 7 | — | 0230-area.js |
| setAreaMode | 15165 | 11 | — | 0230-area.js |
| revealArea | 15177 | 9 | — | 0230-area.js |
| computeAreaOnly | 15187 | 72 | — | 0230-area.js |
| numberPartVec | 15259 | 1 | — | 0230-area.js |
| seriesY | 15262 | 11 | — | 0230-area.js |
| drawArea | 15273 | 88 | — | 0230-area.js |
| fmtK | 15362 | 5 | — | 0230-area.js |
| revState | 15368 | 4 | — | 0230-area.js |
| revUndoable | 15372 | 12 | — | 0230-area.js |
| revRestore | 15384 | 7 | — | 0230-area.js |
| revOpen | 15392 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15411 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15412 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15414 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15419 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15431 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15434 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15448 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15482 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15489 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15497 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15517 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15527 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15531 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15586 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15588 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15726 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15753 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15833 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15977 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16009 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16022 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16038 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16039 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16041 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16053 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16066 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16073 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16077 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16088 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16294 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16311 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16477 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16495 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16498 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16522 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16542 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16549 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16574 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16587 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16653 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16767 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16802 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16815 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16845 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16867 | 1 | — | 0260-volume.js |
| shapeTo3d | 16869 | 7 | — | 0260-volume.js |
| buildVolume3d | 16876 | 143 | — | 0260-volume.js |
| volumeAuto | 17021 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17033 | 6 | — | 0260-volume.js |
| drawSphere | 17041 | 25 | — | 0260-volume.js |
| clearVolume | 17067 | 8 | — | 0260-volume.js |
| setVolumeShade | 17077 | 15 | — | 0260-volume.js |
| solidNow | 17100 | 7 | — | 0260-volume.js |
| showSolidValues | 17107 | 17 | — | 0260-volume.js |
| solidRefresh | 17125 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17130 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17137 | 30 | — | 0260-volume.js |
| volumeSetup | 17168 | 10 | — | 0260-volume.js |
| realRegion | 17188 | 9 | — | 0260-volume.js |
| findRealRegion | 17197 | 58 | — | 0260-volume.js |
| signChanges | 17256 | 9 | — | 0260-volume.js |
| polar | 17265 | 1 | — | 0260-volume.js |
| regionExpr | 17268 | 6 | — | 0260-volume.js |
| regionNumeric | 17276 | 10 | — | 0260-volume.js |
| regionDigits | 17287 | 1 | — | 0260-volume.js |
| regionExact | 17293 | 1 | — | 0260-volume.js |
| regionIntegral | 17296 | 9 | — | 0260-volume.js |
| aboutValue | 17306 | 1 | — | 0260-volume.js |
| computeVolume | 17309 | 32 | — | 0260-volume.js |
| encOffer | 17344 | 9 | — | 0260-volume.js |
| computeSurface | 17355 | 64 | — | 0260-volume.js |
| encD | 17442 | 1 | — | 0260-volume.js |
| encGrid | 17444 | 5 | — | 0260-volume.js |
| encParts | 17450 | 22 | — | 0260-volume.js |
| encEdge | 17474 | 14 | — | 0260-volume.js |
| nearSimples | 17489 | 12 | — | 0260-volume.js |
| nearSimple | 17501 | 1 | — | 0260-volume.js |
| shiftSq | 17503 | 1 | — | 0260-volume.js |
| encValues | 17505 | 1 | — | 0260-volume.js |
| encRound | 17507 | 39 | — | 0260-volume.js |
| encRect | 17548 | 33 | — | 0260-volume.js |
| encSum | 17583 | 28 | — | 0260-volume.js |
| encNumeric | 17613 | 6 | — | 0260-volume.js |
| encText | 17620 | 12 | — | 0260-volume.js |
| encExpr | 17634 | 13 | — | 0260-volume.js |
| encIntegral | 17649 | 20 | — | 0260-volume.js |
| encRegion | 17672 | 34 | — | 0260-volume.js |
| computeEnclosed | 17707 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17797 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17798 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17812 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17829 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17831 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17930 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18002 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18019 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18019 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18021 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18028 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18043 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18051 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18057 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18091 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18101 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18113 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18197 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18203 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18221 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18294 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18296 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18305 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18330 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18361 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18427 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18447 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18460 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18471 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18472 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18478 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18528 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18529 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18535 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18559 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18568 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18599 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18606 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18609 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18616 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18634 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18638 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18661 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18668 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18673 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18674 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18857 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18870 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18920 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18928 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18944 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18978 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18996 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18997 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19004 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19010 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19022 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19027 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19042 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19061 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19082 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19132 | 10 | — | 0290-3d-plot-1.js |
| labText | 19143 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19146 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19147 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19158 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19173 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19178 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19197 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19212 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19241 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19243 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19245 | 1 | — | 0290-3d-plot-1.js |
| digits | 19247 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19257 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19261 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19268 | 29 | — | 0290-3d-plot-1.js |
| digText | 19298 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19307 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19309 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19311 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19315 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19327 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19407 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19416 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19432 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19439 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19608 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19635 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19664 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19685 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19697 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19710 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19723 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19783 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19786 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19815 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19893 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19924 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19966 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20012 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20019 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20025 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20034 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20039 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20045 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20046 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20047 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20051 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20052 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20053 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20061 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20113 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20137 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20194 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20224 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20255 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20279 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20286 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20341 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20348 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20559 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20578 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20621 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20624 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20625 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20627 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20631 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20637 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20752 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20800 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20820 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20955 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20968 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21025 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21146 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21311 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21354 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21554 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21575 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21577 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21588 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21607 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21638 | 1 | — | 0310-3d-plot-3.js |
| pp | 21640 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21643 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21650 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21660 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21667 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21705 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21745 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21753 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21760 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21790 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21792 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21799 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21816 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21830 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21905 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22020 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22090 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22119 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22172 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22197 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22256 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22268 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22520 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22524 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23307 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23320 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23341 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23372 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23592 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23593 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23595 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23604 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23605 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23607 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23610 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23611 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23617 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23628 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23629 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23642 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23675 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23689 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23709 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23732 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23756 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23777 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23792 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23812 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23837 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23847 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23870 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23899 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24423 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24429 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24431 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24450 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24508 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24512 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24518 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24526 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24538 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24740 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24743 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24746 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24747 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24748 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24774 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24781 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24793 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24802 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24822 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24845 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24851 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24855 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24874 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24912 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24956 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24990 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24992 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24993 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24999 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25001 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25013 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25026 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25038 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25049 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25068 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25081 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25103 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25110 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25122 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25127 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25172 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25200 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25215 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25252 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25320 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25531 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25556 | 14 | — | 0380-user-definitions.js |
| noteNames | 25571 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25587 | 26 | — | 0380-user-definitions.js |
| renameDef | 25617 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25626 | 1 | — | 0380-user-definitions.js |
| openDefs | 25627 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25774 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25782 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25801 | 9 | — | 0390-exchange-rates.js |
| openRates | 25810 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25844 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25854 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25855 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25864 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25875 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25885 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25929 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25950 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25962 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25975 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25988 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25989 | 28 | — | 0400-history-search-selection.js |
| selKey | 26022 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26023 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26047 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26072 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26080 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26108 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26116 | 12 | — | 0400-history-search-selection.js |
| selMore | 26128 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26201 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26206 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26218 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26219 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26235 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26244 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26269 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26294 | 12 | — | 0410-memory-keys.js |
| showMemory | 26306 | 6 | — | 0410-memory-keys.js |
| memOp | 26318 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26335 | 3 | — | 0410-memory-keys.js |
| memAdd | 26338 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26388 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26405 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26415 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26421 | 5 | — | 0420-what-is-new.js |
| closeNews | 26428 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26429 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26474 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26497 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26498 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26501 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26512 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26514 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26543 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26553 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26558 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26567 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26617 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26619 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26635 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26644 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26653 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26671 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26693 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26711 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26720 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26737 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26740 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26746 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26755 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26765 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26776 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26799 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26820 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26821 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26835 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26841 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26847 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26862 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26966 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26973 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27001 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27007 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27016 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27023 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27032 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27037 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27042 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27043 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27044 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27053 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27058 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27069 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27076 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27100 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27103 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27120 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27151 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27158 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27161 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27164 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27168 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27179 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27198 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27416 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27434 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27436 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27444 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27447 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27456 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27463 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27470 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27498 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27499 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27503 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27515 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27529 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27591 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27624 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27713 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27726 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27759 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27822 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27824 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27860 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27867 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27869 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27870 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27872 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27872 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27873 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27875 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27877 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27878 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27881 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27885 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27885 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27887 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27888 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27889 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27891 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27893 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27906 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27912 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27915 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27916 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27920 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27981 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27991 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28001 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28104 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28179 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28229 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28302 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28342 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28347 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28353 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28411 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28418 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28420 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28440 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28441 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28442 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28444 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28447 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28448 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28494 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28509 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28513 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28519 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28525 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28571 | 1 | — | 0450-conversion.js |
| fuelFrom | 28572 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28575 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28594 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28596 | 5 | — | 0460-statistics-1.js |
| statNum | 28602 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28617 | 5 | — | 0460-statistics-1.js |
| statVal | 28626 | 4 | — | 0460-statistics-1.js |
| statPlain | 28638 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28649 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28661 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28673 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28686 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28693 | 4 | — | 0460-statistics-1.js |
| statMedian | 28703 | 1 | — | 0460-statistics-1.js |
| statSum | 28707 | 5 | — | 0460-statistics-1.js |
| statOne | 28713 | 17 | — | 0460-statistics-1.js |
| allSame | 28733 | 1 | — | 0460-statistics-1.js |
| statLine | 28736 | 17 | — | 0460-statistics-1.js |
| statR2 | 28755 | 10 | — | 0460-statistics-1.js |
| statModels | 28766 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28885 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28895 | 14 | — | 0460-statistics-1.js |
| slipKey | 28937 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28939 | 155 | — | 0460-statistics-1.js |
| importDecode | 29109 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29126 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29147 | 7 | — | 0460-statistics-1.js |
| importParse | 29155 | 33 | — | 0460-statistics-1.js |
| importFailText | 29188 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29199 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29214 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29289 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29313 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29319 | 2 | — | 0460-statistics-1.js |
| noteWord | 29323 | 1 | — | 0460-statistics-1.js |
| noteUses | 29325 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29339 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30009 | 9 | — | 0460-statistics-1.js |
| DISTS | 30019 | 7 | — | 0460-statistics-1.js |
| distCheck | 30028 | 7 | — | 0460-statistics-1.js |
| distPdf | 30036 | 14 | — | 0460-statistics-1.js |
| distMoments | 30071 | 7 | — | 0470-statistics-2.js |
| distRange | 30078 | 8 | — | 0470-statistics-2.js |
| distExpr | 30092 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30109 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30152 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30180 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30196 | 8 | — | 0470-statistics-2.js |
| tickNum | 30204 | 1 | — | 0470-statistics-2.js |
| binStep | 30208 | 10 | — | 0470-statistics-2.js |
| statPoly | 30219 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30240 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30242 | 1 | — | 0470-statistics-2.js |
| statsNow | 30248 | 1 | — | 0470-statistics-2.js |
| statsWith | 30255 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30267 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30290 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30304 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31041 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31406 | 1 | — | 0480-tools-1.js |
| toolMatches | 31407 | 6 | — | 0480-tools-1.js |
| toolTexts | 31418 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31431 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31440 | 4 | — | 0480-tools-1.js |
| toolMoment | 31449 | 1 | — | 0480-tools-1.js |
| toolCopy | 31450 | 1 | — | 0480-tools-1.js |
| toolKeep | 31451 | 1 | — | 0480-tools-1.js |
| toolMemo | 31453 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31454 | 1 | — | 0480-tools-1.js |
| itApi | 31455 | 8 | — | 0480-tools-1.js |
| loadCAD | 31464 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31470 | 4 | — | 0480-tools-1.js |
| cadApi | 31474 | 12 | — | 0480-tools-1.js |
| openCAD | 31486 | 4 | — | 0480-tools-1.js |
| pickCad | 31492 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31517 | 8 | — | 0480-tools-1.js |
| cadArrived | 31525 | 26 | — | 0480-tools-1.js |
| loadAR | 31552 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31555 | 4 | — | 0480-tools-1.js |
| arApi | 31561 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31568 | 3 | — | 0480-tools-1.js |
| loadTech | 31574 | 4 | — | 0480-tools-1.js |
| jsonOf | 31578 | 1 | — | 0480-tools-1.js |
| techApi | 31579 | 23 | — | 0480-tools-1.js |
| openTech | 31602 | 3 | — | 0480-tools-1.js |
| addToolLine | 31607 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31621 | 1 | — | 0480-tools-1.js |
| itKindOf | 31626 | 15 | — | 0480-tools-1.js |
| itWork | 31641 | 4 | — | 0480-tools-1.js |
| itPreview | 31646 | 8 | — | 0480-tools-1.js |
| itCommit | 31655 | 8 | — | 0480-tools-1.js |
| updateItBand | 31666 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31682 | 3 | — | 0480-tools-1.js |
| useTool | 31685 | 11 | — | 0480-tools-1.js |
| toolRow | 31696 | 5 | — | 0480-tools-1.js |
| openTools | 31701 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31767 | 2 | — | 0480-tools-1.js |
| PV | 31770 | 23 | — | 0480-tools-1.js |
| PHYS | 31795 | 144 | — | 0480-tools-1.js |
| sigDigits | 31940 | 8 | — | 0480-tools-1.js |
| sigRound | 31950 | 13 | — | 0480-tools-1.js |
| unitShow | 31964 | 1 | — | 0480-tools-1.js |
| supNum | 31965 | 1 | — | 0480-tools-1.js |
| unitDim | 31968 | 8 | — | 0480-tools-1.js |
| physValue | 31978 | 11 | — | 0480-tools-1.js |
| physParse | 31990 | 6 | — | 0480-tools-1.js |
| physSolve | 31997 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32037 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32238 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32239 | 1 | — | 0480-tools-1.js |
| prRng | 32242 | 5 | — | 0480-tools-1.js |
| prGcd | 32247 | 1 | — | 0480-tools-1.js |
| prQ | 32248 | 1 | — | 0480-tools-1.js |
| prQtext | 32249 | 1 | — | 0480-tools-1.js |
| prPoly | 32252 | 9 | — | 0480-tools-1.js |
| prMake | 32262 | 75 | — | 0480-tools-1.js |
| prSteps | 32338 | 1 | — | 0480-tools-1.js |
| prAsk | 32339 | 6 | — | 0480-tools-1.js |
| prAnswer | 32346 | 8 | — | 0480-tools-1.js |
| prParts | 32355 | 7 | — | 0480-tools-1.js |
| prJudge | 32363 | 23 | — | 0480-tools-1.js |
| prHint | 32387 | 11 | — | 0480-tools-1.js |
| prRedo | 32398 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32399 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32400 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32404 | 2 | — | 0480-tools-1.js |
| prIsIT | 32406 | 1 | — | 0480-tools-1.js |
| prSub | 32407 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32408 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32409 | 76 | — | 0480-tools-1.js |
| prAskIT | 32485 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32511 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32523 | 18 | — | 0480-tools-1.js |
| prHintIT | 32542 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32570 | 32 | — | 0480-tools-1.js |
| itGoName | 32718 | 6 | — | 0490-tools-2.js |
| itGo | 32724 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32729 | 23 | — | 0490-tools-2.js |
| openITIndex | 32752 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32766 | 13 | — | 0490-tools-2.js |
| prPrint | 32779 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32789 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32899 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32983 | 1 | — | 0490-tools-2.js |
| cardOf | 32992 | 1 | — | 0490-tools-2.js |
| levelName | 32993 | 1 | — | 0490-tools-2.js |
| openLearn | 32994 | 30 | — | 0490-tools-2.js |
| cardGraph | 33025 | 34 | — | 0490-tools-2.js |
| cardExample | 33062 | 18 | — | 0490-tools-2.js |
| cardSection | 33080 | 1 | — | 0490-tools-2.js |
| symLearned | 33097 | 1 | — | 0490-tools-2.js |
| symDictInto | 33098 | 26 | — | 0490-tools-2.js |
| symExample | 33126 | 5 | — | 0490-tools-2.js |
| symSlider | 33132 | 25 | — | 0490-tools-2.js |
| openSymCard | 33158 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33185 | 33 | — | 0490-tools-2.js |
| openCard | 33219 | 34 | — | 0490-tools-2.js |
| autoArgs | 33254 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33264 | 27 | — | 0490-tools-2.js |
| keyWhere | 33295 | 8 | — | 0490-tools-2.js |
| howShown | 33303 | 1 | — | 0490-tools-2.js |
| howGo | 33304 | 1 | — | 0490-tools-2.js |
| howRow | 33305 | 9 | — | 0490-tools-2.js |
| cardForLine | 33315 | 24 | — | 0490-tools-2.js |
| cardKeys | 33340 | 1 | — | 0490-tools-2.js |
| cardHow | 33345 | 7 | — | 0490-tools-2.js |
| lsE | 33353 | 1 | — | 0490-tools-2.js |
| lsS | 33354 | 1 | — | 0490-tools-2.js |
| lessonFill | 33365 | 10 | — | 0490-tools-2.js |
| prHow | 33376 | 1 | — | 0490-tools-2.js |
| unitSheet | 33379 | 10 | — | 0490-tools-2.js |
| newestLine | 33392 | 1 | — | 0490-tools-2.js |
| openToolId | 33393 | 1 | — | 0490-tools-2.js |
| open3dTry | 33394 | 7 | — | 0490-tools-2.js |
| needLine | 33401 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33402 | 36 | — | 0490-tools-2.js |
| openAppCard | 33438 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33457 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33462 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33470 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33482 | 8 | — | 0500-lists.js |
| openLists | 33490 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33500 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33559 | 2 | — | 0510-result-actions.js |
| copyActs | 33561 | 1 | — | 0510-result-actions.js |
| valueSheet | 33562 | 6 | — | 0510-result-actions.js |
| resultSheet | 33570 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33584 | 7 | — | 0510-result-actions.js |
| keepResult | 33596 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33763 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33965 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34002 | 10 | — | 0520-settings.js |
| fitBar | 34018 | 8 | — | 0520-settings.js |
| fitEntry | 34036 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34052 | 10 | — | 0520-settings.js |
| precisionSheet | 34063 | 14 | — | 0520-settings.js |
| cycle | 34077 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34103 | 5 | — | 0530-about.js |
| shareApp | 34109 | 6 | — | 0530-about.js |
| sendFeedback | 34117 | 9 | — | 0530-about.js |
| openAbout | 34126 | 51 | — | 0530-about.js |
| loadLicenses | 34178 | 10 | — | 0530-about.js |
| openLicenses | 34188 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34218 | 1 | — | 0540-pro.js |
| proPrompt | 34224 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34261 | 5 | — | 0540-pro.js |
| openTerms | 34269 | 1 | — | 0540-pro.js |
| cautionLine | 34275 | 4 | — | 0540-pro.js |
| joinSentences | 34280 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34285 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34297 | 1 | — | 0540-pro.js |
| PRO_LINE | 34299 | 24 | — | 0540-pro.js |
| PRO_INFO | 34324 | 32 | — | 0540-pro.js |
| proFeatures | 34360 | 7 | — | 0540-pro.js |
| proIco | 34390 | 6 | — | 0540-pro.js |
| freeFeatures | 34397 | 6 | — | 0540-pro.js |
| openPro | 34403 | 7 | — | 0540-pro.js |
| proStrip | 34414 | 18 | — | 0540-pro.js |
| fillPro | 34432 | 78 | — | 0540-pro.js |
| buyPro | 34510 | 4 | — | 0540-pro.js |
| restorePro | 34514 | 5 | — | 0540-pro.js |
| proChanged | 34520 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34536 | 30 | — | 0550-export.js |
| plainNumber | 34571 | 4 | — | 0550-export.js |
| clearHistImport | 34583 | 4 | histImport | 0550-export.js |
| importHistory | 34587 | 6 | histImport | 0550-export.js |
| csvContext | 34608 | 6 | — | 0550-export.js |
| readContext | 34614 | 13 | — | 0550-export.js |
| mapSnapshot | 34627 | 1 | — | 0550-export.js |
| fitFormOk | 34632 | 1 | — | 0550-export.js |
| histArith | 34638 | 28 | — | 0550-export.js |
| histValueOk | 34666 | 1 | — | 0550-export.js |
| histDec | 34674 | 1 | — | 0550-export.js |
| histKindCell | 34682 | 1 | — | 0550-export.js |
| histValueCell | 34689 | 1 | — | 0550-export.js |
| histSolFits | 34692 | 9 | — | 0550-export.js |
| histValueFits | 34704 | 21 | — | 0550-export.js |
| histToolFromFile | 34729 | 15 | — | 0550-export.js |
| histKeyExpr | 34745 | 1 | — | 0550-export.js |
| histFromComma | 34747 | 7 | — | 0550-export.js |
| histFromFile | 34758 | 6 | — | 0550-export.js |
| histExprFromFile | 34767 | 4 | — | 0550-export.js |
| histMinute | 34773 | 1 | — | 0550-export.js |
| histFileSame | 34786 | 23 | — | 0550-export.js |
| histAnswerKey | 34812 | 6 | — | 0550-export.js |
| histSameLine | 34821 | 2 | — | 0550-export.js |
| renumberRead | 34827 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34842 | 6 | — | 0550-export.js |
| parseHistoryFile | 34849 | 91 | — | 0550-export.js |
| histCsvKey | 34965 | 1 | — | 0550-export.js |
| readHistoryFile | 34974 | 85 | histPinned | 0550-export.js |
| historyFileText | 35063 | 1 | — | 0550-export.js |
| exportHistory | 35066 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35097 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35102 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35110 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35120 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35126 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35135 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35153 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35183 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35206 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35213 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35248 | 7 | — | 0570-back-pause.js |
| resetKeys | 35259 | 5 | — | 0570-back-pause.js |
| resetSheet | 35264 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35289 | 12 | — | 0570-back-pause.js |
| undoReady | 35303 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35307 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35309 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35312 | 6 | — | 0570-back-pause.js |
| resetAll | 35318 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35348 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35357 | 23 | — | 0570-back-pause.js |
| defsOf | 35380 | 1 | — | 0570-back-pause.js |
| namesGone | 35382 | 10 | — | 0570-back-pause.js |
| putBackLater | 35394 | 7 | — | 0570-back-pause.js |
| resetUndo | 35401 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35462 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35471 | 4 | — | 0570-back-pause.js |
| plainObj | 35475 | 1 | — | 0570-back-pause.js |
| keptInner | 35477 | 1 | — | 0570-back-pause.js |
| nameOk | 35479 | 1 | — | 0570-back-pause.js |
| textOk | 35480 | 1 | — | 0570-back-pause.js |
| defVarOk | 35481 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35482 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35485 | 2 | — | 0570-back-pause.js |
| backupValue | 35488 | 56 | — | 0570-back-pause.js |
| backupCheck | 35547 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35596 | 4 | — | 0570-back-pause.js |
| utf8Size | 35621 | 10 | — | 0570-back-pause.js |
| megabytes | 35631 | 1 | — | 0570-back-pause.js |
| groupedInt | 35632 | 1 | — | 0570-back-pause.js |
| backupOver | 35634 | 35 | — | 0570-back-pause.js |
| backupData | 35670 | 24 | — | 0570-back-pause.js |
| backupExport | 35694 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35731 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35745 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35763 | 13 | — | 0570-back-pause.js |
| backupArrived | 35777 | 7 | — | 0570-back-pause.js |
| backupSheet | 35785 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35815 | 1 | — | 0570-back-pause.js |
| defineEach | 35817 | 12 | — | 0570-back-pause.js |
| backupApply | 35829 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35878 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35879 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35912 | 3 | — | 0580-boot.js |
| activeSkin | 35915 | 1 | — | 0580-boot.js |
| skinFace | 35917 | 6 | — | 0580-boot.js |
| openSettingAt | 35924 | 8 | — | 0580-boot.js |
| openThemes | 35933 | 5 | — | 0580-boot.js |
| closeSkinTip | 35943 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35944 | 21 | skinTip | 0580-boot.js |
| tellBars | 35968 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35978 | 7 | — | 0580-boot.js |
| addKeyHint | 35986 | 4 | — | 0580-boot.js |
| syncKeyHints | 35990 | 6 | — | 0580-boot.js |
| fitKeyHints | 35998 | 13 | — | 0580-boot.js |
| applyTheme | 36012 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36043 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36067 | 20 | — | 0580-boot.js |
| chooseLanguage | 36090 | 5 | — | 0580-boot.js |
| langAutoLabel | 36096 | 5 | — | 0580-boot.js |
| langAutoNote | 36101 | 1 | — | 0580-boot.js |
| setLanguage | 36102 | 25 | — | 0580-boot.js |
| boot | 36151 | 28 | — | 0580-boot.js |
| startupMark | 36184 | 8 | — | 0580-boot.js |
| startEngine | 36192 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
