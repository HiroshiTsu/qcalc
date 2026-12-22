# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,250、ページの関数の一番上の関数 1,586、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22525 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30305 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29340 | 665 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23900 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22269 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5106 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27199 | 216 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25321 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16089 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33764 | 202 | settings | 0520-settings.js |
| openPlot | 13245 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21355 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24539 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 32038 | 193 | tools | 0480-tools-1.js |
| openWhole | 8739 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18675 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20349 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19440 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16312 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21147 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 31042 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28940 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11029 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25628 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31796 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16877 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15834 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15589 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13922 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20821 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11191 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1538 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2529 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27432 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1410 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10479 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1545 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2035 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2270 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25801 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7879 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2494 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25929 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29213 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1542 | 46 | 2 | keepLine, releaseKept |
| histSel | 1518 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1547 | 7 | 2 | liveCell, liveCellOff |
| page | 1829 | 7 | 2 | setPage, settingsChanged |
| sugData | 12102 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35878 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1518 | 4 | 2 | closeNews, showNews |
| memory | 1520 | 4 | 2 | memAdd, memOp |
| fromBand | 1548 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 494 | 3 | 2 | ansAgain, ansBack |
| committing | 5083 | 3 | 2 | commit, commitWork |
| stopping | 5083 | 3 | 2 | commit, commitWork |
| skinTip | 35943 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1518 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1547 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1618 | 2 | 2 | autoFold, foldKeys |
| refitT | 650 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 731 | 1 | 2 | openSettings, saveSettings |
| livePending | 1546 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5083 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11562 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12102 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34581 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26644 | 4 | 1 | digitsMark |
| histReveal | 1551 | 3 | 1 | revealHistLine |
| pinch | 1678 | 3 | 1 | bindPinch |
| engineName | 34094 | 3 | 1 | startEngine |
| toastTimer | 331 | 2 | 1 | toast |
| ansFromPage | 504 | 2 | 1 | setAnsFromPage |
| liveRes | 1546 | 2 | 1 | showPreview |
| progEl | 2207 | 2 | 1 | progBand |
| previewTimer | 3097 | 2 | 1 | exprChanged |
| busyTimer | 5083 | 2 | 1 | commitWork |
| flashTimer | 5377 | 2 | 1 | flashRecorded |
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
| isMisplaced | 4071 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4072 | 6 | — | 0090-elements-2.js |
| endsOpen | 4079 | 1 | — | 0090-elements-2.js |
| localMessage | 4080 | 13 | — | 0090-elements-2.js |
| sayable | 4101 | 1 | — | 0090-elements-2.js |
| POLE | 4102 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4103 | 1 | — | 0090-elements-2.js |
| typedCall | 4105 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4116 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4129 | 1 | — | 0100-giac-1.js |
| casKind | 4130 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4149 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4161 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4171 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4181 | 10 | — | 0100-giac-1.js |
| casHint | 4192 | 13 | — | 0100-giac-1.js |
| casLoad | 4208 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4212 | 9 | — | 0100-giac-1.js |
| casFailText | 4223 | 1 | — | 0100-giac-1.js |
| casPlain | 4230 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4231 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4236 | 6 | — | 0100-giac-1.js |
| casSame | 4244 | 5 | — | 0100-giac-1.js |
| casNum | 4265 | 6 | — | 0100-giac-1.js |
| casClose | 4273 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4278 | 1 | — | 0100-giac-1.js |
| listOf | 4279 | 1 | — | 0100-giac-1.js |
| casCheck | 4280 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4388 | 5 | — | 0100-giac-1.js |
| casDefinite | 4398 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4450 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4482 | 23 | — | 0100-giac-1.js |
| topSplit | 4506 | 9 | — | 0100-giac-1.js |
| casAngled | 4521 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4527 | 12 | — | 0100-giac-1.js |
| casTry | 4539 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4674 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4693 | 65 | — | 0100-giac-1.js |
| topArgs | 4759 | 10 | — | 0100-giac-1.js |
| engineForm | 4773 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4774 | 77 | — | 0100-giac-1.js |
| exactAgain | 4862 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4873 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4910 | 15 | — | 0100-giac-1.js |
| quantityName | 4925 | 1 | — | 0100-giac-1.js |
| dimText | 4927 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4939 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4944 | 25 | — | 0100-giac-1.js |
| showPreview | 4977 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4989 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4990 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4991 | 36 | — | 0100-giac-1.js |
| inchHint | 5030 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5041 | 1 | — | 0100-giac-1.js |
| symbolNote | 5044 | 20 | — | 0100-giac-1.js |
| inchNote | 5064 | 11 | — | 0100-giac-1.js |
| cutMessage | 5076 | 6 | — | 0100-giac-1.js |
| commit | 5094 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5106 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5371 | 1 | — | 0100-giac-1.js |
| keptStale | 5372 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5374 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5378 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5385 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5429 | 19 | — | 0100-giac-1.js |
| releaseKept | 5450 | 31 | kept | 0100-giac-1.js |
| keptCut | 5486 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5534 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5557 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5567 | 16 | — | 0100-giac-1.js |
| definitionMade | 5583 | 27 | — | 0100-giac-1.js |
| setInput | 5610 | 8 | — | 0100-giac-1.js |
| hasAns | 5624 | 1 | — | 0110-giac-2.js |
| ansResolved | 5625 | 13 | — | 0110-giac-2.js |
| ansAgain | 5643 | 22 | ansLater | 0110-giac-2.js |
| announce | 5688 | 7 | — | 0110-giac-2.js |
| formBoxes | 5721 | 1 | — | 0110-giac-2.js |
| cfRow | 5723 | 1 | — | 0110-giac-2.js |
| cfCol | 5724 | 1 | — | 0110-giac-2.js |
| cfOp | 5725 | 1 | — | 0110-giac-2.js |
| cfBig | 5726 | 1 | — | 0110-giac-2.js |
| cfT | 5727 | 1 | — | 0110-giac-2.js |
| cfLbl | 5728 | 1 | — | 0110-giac-2.js |
| textWidth | 5828 | 1 | — | 0110-giac-2.js |
| cfTeX | 5830 | 1 | — | 0110-giac-2.js |
| renderTeX | 5831 | 4 | — | 0110-giac-2.js |
| scanBox | 5839 | 11 | — | 0110-giac-2.js |
| boxText | 5851 | 5 | — | 0110-giac-2.js |
| isName | 5856 | 1 | — | 0110-giac-2.js |
| asUnknown | 5859 | 5 | — | 0110-giac-2.js |
| formUnknown | 5867 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5869 | 9 | — | 0110-giac-2.js |
| formVar | 5879 | 5 | — | 0110-giac-2.js |
| formValue | 5884 | 10 | — | 0110-giac-2.js |
| eqNames | 5895 | 4 | — | 0110-giac-2.js |
| countEq | 5899 | 1 | — | 0110-giac-2.js |
| formProblems | 5901 | 36 | — | 0110-giac-2.js |
| formMissing | 5938 | 9 | — | 0110-giac-2.js |
| openForm | 5948 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6071 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6133 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6157 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6207 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6211 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6246 | 7 | — | 0110-giac-2.js |
| showCellPos | 6253 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6258 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6286 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6296 | 1 | — | 0110-giac-2.js |
| buildEquations | 6297 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6331 | 2 | — | 0110-giac-2.js |
| removeEquation | 6333 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6344 | 6 | — | 0110-giac-2.js |
| eqSide | 6351 | 5 | — | 0110-giac-2.js |
| solveExpr | 6356 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6370 | 4 | — | 0110-giac-2.js |
| closeForm | 6374 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6386 | 4 | — | 0110-giac-2.js |
| focusBox | 6393 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6402 | 11 | — | 0110-giac-2.js |
| formEnter | 6416 | 17 | — | 0110-giac-2.js |
| formChanged | 6433 | 67 | — | 0110-giac-2.js |
| revealResult | 6504 | 14 | — | 0110-giac-2.js |
| formInsert | 6519 | 17 | — | 0110-giac-2.js |
| formCalculate | 6536 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6569 | 8 | — | 0110-giac-2.js |
| formRestore | 6577 | 8 | — | 0110-giac-2.js |
| formRemember | 6586 | 19 | — | 0110-giac-2.js |
| keepDraft | 6608 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6613 | 5 | — | 0110-giac-2.js |
| formStep | 6619 | 14 | — | 0110-giac-2.js |
| formClear | 6633 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6644 | 23 | — | 0110-giac-2.js |
| matrixCells | 6668 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6678 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6691 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6708 | 11 | — | 0110-giac-2.js |
| pasteValue | 6721 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6729 | 10 | — | 0110-giac-2.js |
| pastedValues | 6740 | 12 | — | 0110-giac-2.js |
| pasteText | 6754 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6760 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6827 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6836 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6865 | 27 | — | 0110-giac-2.js |
| parseBlock | 6892 | 17 | — | 0110-giac-2.js |
| formPaste | 6909 | 42 | — | 0110-giac-2.js |
| splitTop | 6953 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6964 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7007 | 8 | — | 0110-giac-2.js |
| hasX | 7021 | 1 | — | 0110-giac-2.js |
| hasVar | 7022 | 1 | — | 0110-giac-2.js |
| r6 | 7023 | 1 | — | 0110-giac-2.js |
| eqVars | 7024 | 4 | — | 0110-giac-2.js |
| formGraphable | 7028 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7048 | 11 | — | 0110-giac-2.js |
| around | 7059 | 1 | — | 0110-giac-2.js |
| pairText | 7060 | 1 | — | 0110-giac-2.js |
| formGraph | 7061 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7145 | 11 | — | 0120-giac-3.js |
| plotSystem | 7157 | 15 | — | 0120-giac-3.js |
| matrixRows | 7183 | 15 | — | 0120-giac-3.js |
| graphRoute | 7198 | 32 | — | 0120-giac-3.js |
| graphOf | 7230 | 23 | — | 0120-giac-3.js |
| graphLabel | 7254 | 2 | — | 0120-giac-3.js |
| plottable | 7261 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7270 | 1 | — | 0120-giac-3.js |
| beforeClose | 7272 | 4 | — | 0120-giac-3.js |
| selectBox | 7278 | 17 | — | 0120-giac-3.js |
| firstPart | 7297 | 5 | — | 0120-giac-3.js |
| referenceParts | 7315 | 1 | — | 0120-giac-3.js |
| referenceText | 7316 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7317 | 1 | — | 0120-giac-3.js |
| lineRefs | 7319 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7320 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7342 | 16 | — | 0120-giac-3.js |
| rowValue | 7363 | 7 | — | 0120-giac-3.js |
| insertText | 7373 | 7 | — | 0120-giac-3.js |
| wrapValue | 7380 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7394 | 7 | — | 0120-giac-3.js |
| roundHowText | 7402 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7408 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7433 | 4 | — | 0120-giac-3.js |
| halfUlp | 7438 | 5 | — | 0120-giac-3.js |
| keptValue | 7450 | 7 | — | 0120-giac-3.js |
| applyUnc | 7459 | 10 | — | 0120-giac-3.js |
| settlePM | 7473 | 1 | — | 0120-giac-3.js |
| settleUnc | 7478 | 21 | — | 0120-giac-3.js |
| pmRight | 7517 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7518 | 1 | — | 0120-giac-3.js |
| lossKind | 7519 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7534 | 1 | — | 0120-giac-3.js |
| lossFound | 7537 | 17 | — | 0120-giac-3.js |
| settleLoss | 7556 | 31 | — | 0120-giac-3.js |
| lossPreview | 7589 | 6 | — | 0120-giac-3.js |
| decParts | 7597 | 6 | — | 0120-giac-3.js |
| sigDigits | 7604 | 1 | — | 0120-giac-3.js |
| roundSig | 7606 | 12 | — | 0120-giac-3.js |
| decAgree | 7619 | 7 | — | 0120-giac-3.js |
| curPrecision | 7627 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7631 | 1 | — | 0120-giac-3.js |
| ansBack | 7647 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7666 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7669 | 1 | — | 0120-giac-3.js |
| bigTried | 7670 | 1 | — | 0120-giac-3.js |
| hpGet | 7671 | 1 | — | 0120-giac-3.js |
| selUnc | 7675 | 5 | — | 0120-giac-3.js |
| lineUsable | 7681 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7683 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7687 | 5 | — | 0120-giac-3.js |
| refApprox | 7693 | 10 | — | 0120-giac-3.js |
| refineRefs | 7707 | 30 | — | 0120-giac-3.js |
| lineAgain | 7742 | 1 | — | 0120-giac-3.js |
| bigExact | 7743 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7785 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7797 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7803 | 4 | — | 0120-giac-3.js |
| insertResult | 7808 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7846 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7855 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7857 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7863 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7864 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7872 | 1 | — | 0120-giac-3.js |
| renderHistory | 7880 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7919 | 4 | — | 0120-giac-3.js |
| drawOlder | 7923 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7938 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7942 | 12 | — | 0120-giac-3.js |
| historyItem | 7955 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8018 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8044 | 16 | — | 0120-giac-3.js |
| oneItems | 8066 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8067 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8068 | 11 | — | 0120-giac-3.js |
| oneLines | 8079 | 14 | — | 0120-giac-3.js |
| edgeFade | 8095 | 6 | — | 0120-giac-3.js |
| fadeSel | 8105 | 1 | — | 0120-giac-3.js |
| fadesIn | 8106 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8119 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8128 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8154 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8205 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8206 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8214 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8248 | 89 | — | 0120-giac-3.js |
| functionOfX | 8340 | 8 | — | 0120-giac-3.js |
| outerParens | 8349 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8368 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8427 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8437 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8447 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8460 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8464 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8476 | 9 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8488 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8491 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8511 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8517 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8518 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8525 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8554 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8555 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8559 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8579 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8692 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8739 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8928 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8993 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9025 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9045 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10157 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10169 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10192 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10199 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10216 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10220 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10221 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10233 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10244 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10306 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10345 | 117 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10463 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10505 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10512 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10513 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10526 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10527 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10528 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10534 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10560 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10568 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10634 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10676 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10685 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10694 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10703 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10713 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10727 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10743 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10748 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10760 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10761 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10762 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10764 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10767 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10774 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10786 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10787 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10789 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10798 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10801 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10812 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10813 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10830 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10845 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10859 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10860 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10862 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10909 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10927 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10935 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10956 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10957 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10968 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10981 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11015 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11029 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11183 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11192 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11210 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11219 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11240 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11246 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11267 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11273 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11283 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11298 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11330 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11335 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11374 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11403 | 17 | — | 0150-a-line-of-the.js |
| panel | 11422 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11467 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11534 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11542 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11563 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11568 | 14 | — | 0160-examples.js |
| runStarter | 11582 | 6 | nextOpts | 0160-examples.js |
| useExample | 11732 | 5 | — | 0160-examples.js |
| openExamples | 11737 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11771 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11806 | 7 | — | 0170-catalogs.js |
| catName | 11850 | 1 | — | 0170-catalogs.js |
| openCatalog | 11969 | 73 | — | 0170-catalogs.js |
| catalogRow | 12042 | 31 | — | 0170-catalogs.js |
| functionTemplate | 12075 | 11 | — | 0170-catalogs.js |
| useItem | 12086 | 5 | — | 0170-catalogs.js |
| unitText | 12128 | 5 | — | 0170-catalogs.js |
| loadSugData | 12133 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12140 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12168 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12184 | 15 | — | 0170-catalogs.js |
| unitsIn | 12201 | 14 | — | 0170-catalogs.js |
| unitNote | 12215 | 1 | — | 0170-catalogs.js |
| conversionChips | 12217 | 13 | — | 0170-catalogs.js |
| nameChips | 12232 | 40 | — | 0170-catalogs.js |
| unitCategory | 12273 | 4 | — | 0170-catalogs.js |
| showSuggest | 12277 | 11 | — | 0170-catalogs.js |
| applySuggest | 12289 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12310 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12352 | 62 | — | 0170-catalogs.js |
| argContext | 12419 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12437 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12473 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12501 | 1 | — | 0180-plot.js |
| topParts | 12503 | 12 | — | 0180-plot.js |
| topEquals | 12516 | 9 | — | 0180-plot.js |
| lineItems | 12528 | 28 | — | 0180-plot.js |
| equal2dKey | 12560 | 1 | — | 0180-plot.js |
| equal2dFor | 12561 | 9 | — | 0180-plot.js |
| plotItems | 12570 | 7 | — | 0180-plot.js |
| itemDefines | 12580 | 1 | — | 0180-plot.js |
| boxKind | 12594 | 1 | — | 0180-plot.js |
| tRange | 12596 | 1 | — | 0180-plot.js |
| sampleCurve | 12598 | 27 | — | 0180-plot.js |
| marchCells | 12627 | 48 | — | 0180-plot.js |
| gridAxis | 12675 | 1 | — | 0180-plot.js |
| computeImplicit | 12677 | 50 | — | 0180-plot.js |
| implicitWindow | 12728 | 8 | — | 0180-plot.js |
| shownExpr | 12739 | 1 | — | 0180-plot.js |
| setItems | 12740 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12780 | 1 | — | 0190-sliders.js |
| sliderLetters | 12782 | 13 | — | 0190-sliders.js |
| withSliders | 12796 | 4 | — | 0190-sliders.js |
| sliderOf | 12803 | 9 | — | 0190-sliders.js |
| sliderSet | 12812 | 5 | — | 0190-sliders.js |
| sliderNum | 12818 | 5 | — | 0190-sliders.js |
| sliderValues | 12823 | 5 | — | 0190-sliders.js |
| sliderShown | 12828 | 1 | — | 0190-sliders.js |
| sliderBox | 12831 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12957 | 22 | — | 0190-sliders.js |
| sliderGif | 12981 | 39 | — | 0190-sliders.js |
| frameWithBand | 13021 | 12 | — | 0190-sliders.js |
| closedCurve | 13035 | 6 | — | 0190-sliders.js |
| selfCrossings | 13047 | 35 | — | 0190-sliders.js |
| crossesItself | 13082 | 38 | — | 0190-sliders.js |
| overlapShare | 13123 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13159 | 1 | — | 0190-sliders.js |
| curveValue | 13160 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13174 | 23 | — | 0190-sliders.js |
| computeCurves | 13197 | 9 | — | 0190-sliders.js |
| curvesBox | 13207 | 8 | — | 0190-sliders.js |
| drawCurves | 13215 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13235 | 10 | — | 0190-sliders.js |
| openPlot | 13245 | 197 | — | 0190-sliders.js |
| openPlotWith | 13450 | 30 | — | 0190-sliders.js |
| askEngine | 13486 | 4 | — | 0190-sliders.js |
| numValue | 13494 | 4 | — | 0190-sliders.js |
| exactText | 13499 | 4 | — | 0190-sliders.js |
| applyPending | 13504 | 45 | — | 0190-sliders.js |
| compute | 13549 | 92 | — | 0190-sliders.js |
| autoView | 13641 | 50 | — | 0190-sliders.js |
| ctlRoom | 13692 | 4 | — | 0190-sliders.js |
| withoutRoom | 13697 | 5 | — | 0190-sliders.js |
| gifRoom | 13703 | 5 | — | 0190-sliders.js |
| niceStep | 13708 | 6 | — | 0190-sliders.js |
| engineNum | 13715 | 3 | — | 0190-sliders.js |
| fmt | 13719 | 7 | — | 0190-sliders.js |
| gridValues | 13728 | 8 | — | 0190-sliders.js |
| viewOk | 13737 | 4 | — | 0190-sliders.js |
| draw | 13741 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13852 | 27 | — | 0190-sliders.js |
| shortValue | 13881 | 10 | — | 0190-sliders.js |
| zoom | 13891 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13922 | 134 | — | 0190-sliders.js |
| showPoint | 14056 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14082 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14131 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14132 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14137 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14153 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14157 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14158 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14173 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14200 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14210 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14231 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14288 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14290 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14299 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14310 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14321 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14332 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14356 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14369 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14390 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14397 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14404 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14423 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14441 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14443 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14456 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14485 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14490 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14511 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14513 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14532 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14555 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14561 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14568 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14587 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14613 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14625 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14638 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14645 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14646 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14648 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14649 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14656 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14674 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14701 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14769 | 56 | — | 0230-area.js |
| syncAreaBox | 14826 | 8 | — | 0230-area.js |
| setAreaOpen | 14836 | 11 | — | 0230-area.js |
| revToggled | 14849 | 11 | — | 0230-area.js |
| revFailed | 14868 | 6 | — | 0230-area.js |
| revLit | 14874 | 1 | — | 0230-area.js |
| revTo3d | 14875 | 25 | — | 0230-area.js |
| revHint | 14902 | 13 | — | 0230-area.js |
| revReady | 14917 | 7 | — | 0230-area.js |
| buildShapes | 14928 | 27 | — | 0230-area.js |
| buildShapes2d | 14955 | 1 | — | 0230-area.js |
| drawShape2d | 14958 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14969 | 19 | — | 0230-area.js |
| areaG | 14988 | 1 | — | 0230-area.js |
| areaTyped | 14992 | 1 | — | 0230-area.js |
| areaPairChanged | 14993 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15060 | 16 | — | 0230-area.js |
| findCrossings | 15078 | 32 | — | 0230-area.js |
| niceNumber | 15112 | 14 | — | 0230-area.js |
| short | 15126 | 1 | — | 0230-area.js |
| numberPart | 15128 | 4 | — | 0230-area.js |
| splitRoots | 15133 | 8 | — | 0230-area.js |
| computeArea | 15144 | 10 | — | 0230-area.js |
| areaKey | 15155 | 4 | — | 0230-area.js |
| showAreaMode | 15159 | 7 | — | 0230-area.js |
| setAreaMode | 15166 | 11 | — | 0230-area.js |
| revealArea | 15178 | 9 | — | 0230-area.js |
| computeAreaOnly | 15188 | 72 | — | 0230-area.js |
| numberPartVec | 15260 | 1 | — | 0230-area.js |
| seriesY | 15263 | 11 | — | 0230-area.js |
| drawArea | 15274 | 88 | — | 0230-area.js |
| fmtK | 15363 | 5 | — | 0230-area.js |
| revState | 15369 | 4 | — | 0230-area.js |
| revUndoable | 15373 | 12 | — | 0230-area.js |
| revRestore | 15385 | 7 | — | 0230-area.js |
| revOpen | 15393 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15412 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15413 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15415 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15420 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15432 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15435 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15449 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15483 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15490 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15498 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15518 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15528 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15532 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15587 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15589 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15727 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15754 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15834 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15978 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16010 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16023 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16039 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16040 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16042 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16054 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16067 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16074 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16078 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16089 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16295 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16312 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16478 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16496 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16499 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16523 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16543 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16550 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16575 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16588 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16654 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16768 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16803 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16816 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16846 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16868 | 1 | — | 0260-volume.js |
| shapeTo3d | 16870 | 7 | — | 0260-volume.js |
| buildVolume3d | 16877 | 143 | — | 0260-volume.js |
| volumeAuto | 17022 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17034 | 6 | — | 0260-volume.js |
| drawSphere | 17042 | 25 | — | 0260-volume.js |
| clearVolume | 17068 | 8 | — | 0260-volume.js |
| setVolumeShade | 17078 | 15 | — | 0260-volume.js |
| solidNow | 17101 | 7 | — | 0260-volume.js |
| showSolidValues | 17108 | 17 | — | 0260-volume.js |
| solidRefresh | 17126 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17131 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17138 | 30 | — | 0260-volume.js |
| volumeSetup | 17169 | 10 | — | 0260-volume.js |
| realRegion | 17189 | 9 | — | 0260-volume.js |
| findRealRegion | 17198 | 58 | — | 0260-volume.js |
| signChanges | 17257 | 9 | — | 0260-volume.js |
| polar | 17266 | 1 | — | 0260-volume.js |
| regionExpr | 17269 | 6 | — | 0260-volume.js |
| regionNumeric | 17277 | 10 | — | 0260-volume.js |
| regionDigits | 17288 | 1 | — | 0260-volume.js |
| regionExact | 17294 | 1 | — | 0260-volume.js |
| regionIntegral | 17297 | 9 | — | 0260-volume.js |
| aboutValue | 17307 | 1 | — | 0260-volume.js |
| computeVolume | 17310 | 32 | — | 0260-volume.js |
| encOffer | 17345 | 9 | — | 0260-volume.js |
| computeSurface | 17356 | 64 | — | 0260-volume.js |
| encD | 17443 | 1 | — | 0260-volume.js |
| encGrid | 17445 | 5 | — | 0260-volume.js |
| encParts | 17451 | 22 | — | 0260-volume.js |
| encEdge | 17475 | 14 | — | 0260-volume.js |
| nearSimples | 17490 | 12 | — | 0260-volume.js |
| nearSimple | 17502 | 1 | — | 0260-volume.js |
| shiftSq | 17504 | 1 | — | 0260-volume.js |
| encValues | 17506 | 1 | — | 0260-volume.js |
| encRound | 17508 | 39 | — | 0260-volume.js |
| encRect | 17549 | 33 | — | 0260-volume.js |
| encSum | 17584 | 28 | — | 0260-volume.js |
| encNumeric | 17614 | 6 | — | 0260-volume.js |
| encText | 17621 | 12 | — | 0260-volume.js |
| encExpr | 17635 | 13 | — | 0260-volume.js |
| encIntegral | 17650 | 20 | — | 0260-volume.js |
| encRegion | 17673 | 34 | — | 0260-volume.js |
| computeEnclosed | 17708 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17798 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17799 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17813 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17830 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17832 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17931 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18003 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18020 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18020 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18022 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18029 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18044 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18052 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18058 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18092 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18102 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18114 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18198 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18204 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18222 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18295 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18297 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18306 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18331 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18362 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18428 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18448 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18461 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18472 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18473 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18479 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18529 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18530 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18536 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18560 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18569 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18600 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18607 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18610 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18617 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18635 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18639 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18662 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18669 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18674 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18675 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 18858 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18871 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18921 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18929 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18945 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18979 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18997 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18998 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19005 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19011 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19023 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19028 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19043 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19062 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19083 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19133 | 10 | — | 0290-3d-plot-1.js |
| labText | 19144 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19147 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19148 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19159 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19174 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19179 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19198 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19213 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19242 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19244 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19246 | 1 | — | 0290-3d-plot-1.js |
| digits | 19248 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19258 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19262 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19269 | 29 | — | 0290-3d-plot-1.js |
| digText | 19299 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19308 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19310 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19312 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19316 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19328 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19408 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19417 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19433 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19440 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19609 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19636 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19665 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19686 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19698 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19711 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19724 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19784 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19787 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19816 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19894 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19925 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19967 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20013 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20020 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20026 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20035 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20040 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20046 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20047 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20048 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20052 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20053 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20054 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20062 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20114 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20138 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20195 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20225 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20256 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20280 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20287 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20342 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20349 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20560 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20579 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20622 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20625 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20626 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20628 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20632 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20638 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20753 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20801 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20821 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20956 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20969 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21026 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21147 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21312 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21355 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21555 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21576 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21578 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21589 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21608 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21639 | 1 | — | 0310-3d-plot-3.js |
| pp | 21641 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21644 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21651 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21661 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21668 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21706 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21746 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21754 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21761 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21791 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21793 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21800 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21817 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21831 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21906 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22021 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22091 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22120 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22173 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22198 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22257 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22269 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22521 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22525 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23308 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23321 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23342 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23373 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23593 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23594 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23596 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23605 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23606 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23608 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23611 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23612 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23618 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23629 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23630 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23643 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23676 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23690 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23710 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23733 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23757 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23778 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23793 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23813 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23838 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23848 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23871 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23900 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24424 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24430 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24432 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24451 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24509 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24513 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24519 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24527 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24539 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24741 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24744 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24747 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24748 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24749 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24775 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24782 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24794 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24803 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24823 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24846 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24852 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24856 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24875 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24913 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24957 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24991 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24993 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24994 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25000 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25002 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25014 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25027 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25039 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25050 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25069 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25082 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25104 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25111 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25123 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25128 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25173 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25201 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25216 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25253 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25321 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25532 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25557 | 14 | — | 0380-user-definitions.js |
| noteNames | 25572 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25588 | 26 | — | 0380-user-definitions.js |
| renameDef | 25618 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25627 | 1 | — | 0380-user-definitions.js |
| openDefs | 25628 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25775 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25783 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25802 | 9 | — | 0390-exchange-rates.js |
| openRates | 25811 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25845 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25855 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25856 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25865 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25876 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25886 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25930 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25951 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25963 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25976 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25989 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25990 | 28 | — | 0400-history-search-selection.js |
| selKey | 26023 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26024 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26048 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26073 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26081 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26109 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26117 | 12 | — | 0400-history-search-selection.js |
| selMore | 26129 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26202 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26207 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26219 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26220 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26236 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26245 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26270 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26295 | 12 | — | 0410-memory-keys.js |
| showMemory | 26307 | 6 | — | 0410-memory-keys.js |
| memOp | 26319 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26336 | 3 | — | 0410-memory-keys.js |
| memAdd | 26339 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26389 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26406 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26416 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26422 | 5 | — | 0420-what-is-new.js |
| closeNews | 26429 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26430 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26475 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26498 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26499 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26502 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26513 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26515 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26544 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26554 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26559 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26568 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26618 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26620 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26636 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26645 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26654 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26672 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26694 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26712 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26721 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26738 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26741 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26747 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26756 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26766 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26777 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26800 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26821 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26822 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26836 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26842 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26848 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26863 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26967 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26974 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27002 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27008 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27017 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27024 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27033 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27038 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27043 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27044 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27045 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27054 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27059 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27070 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27077 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27101 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27104 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27121 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27152 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27159 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27162 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27165 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27169 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27180 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27199 | 216 | — | 0440-everyday-calculations.js |
| showTable | 27417 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27435 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27437 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27445 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27448 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27457 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27464 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27471 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27499 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27500 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27504 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27516 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27530 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27592 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27625 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27714 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27727 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27760 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27823 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27825 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27861 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27868 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27870 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27871 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27873 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27873 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27874 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27876 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27878 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27879 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27882 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27886 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27886 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27888 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27889 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27890 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27892 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27894 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27907 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27913 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27916 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27917 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27921 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27982 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27992 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28002 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28105 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28180 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28230 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28303 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28343 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28348 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28354 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28412 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28419 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28421 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28441 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28442 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28443 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28445 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28448 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28449 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28495 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28510 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28514 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28520 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28526 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28572 | 1 | — | 0450-conversion.js |
| fuelFrom | 28573 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28576 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28595 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28597 | 5 | — | 0460-statistics-1.js |
| statNum | 28603 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28618 | 5 | — | 0460-statistics-1.js |
| statVal | 28627 | 4 | — | 0460-statistics-1.js |
| statPlain | 28639 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28650 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28662 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28674 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28687 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28694 | 4 | — | 0460-statistics-1.js |
| statMedian | 28704 | 1 | — | 0460-statistics-1.js |
| statSum | 28708 | 5 | — | 0460-statistics-1.js |
| statOne | 28714 | 17 | — | 0460-statistics-1.js |
| allSame | 28734 | 1 | — | 0460-statistics-1.js |
| statLine | 28737 | 17 | — | 0460-statistics-1.js |
| statR2 | 28756 | 10 | — | 0460-statistics-1.js |
| statModels | 28767 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28886 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28896 | 14 | — | 0460-statistics-1.js |
| slipKey | 28938 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28940 | 155 | — | 0460-statistics-1.js |
| importDecode | 29110 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29127 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29148 | 7 | — | 0460-statistics-1.js |
| importParse | 29156 | 33 | — | 0460-statistics-1.js |
| importFailText | 29189 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29200 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29215 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29290 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29314 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29320 | 2 | — | 0460-statistics-1.js |
| noteWord | 29324 | 1 | — | 0460-statistics-1.js |
| noteUses | 29326 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29340 | 665 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30010 | 9 | — | 0460-statistics-1.js |
| DISTS | 30020 | 7 | — | 0460-statistics-1.js |
| distCheck | 30029 | 7 | — | 0460-statistics-1.js |
| distPdf | 30037 | 14 | — | 0460-statistics-1.js |
| distMoments | 30072 | 7 | — | 0470-statistics-2.js |
| distRange | 30079 | 8 | — | 0470-statistics-2.js |
| distExpr | 30093 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30110 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30153 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30181 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30197 | 8 | — | 0470-statistics-2.js |
| tickNum | 30205 | 1 | — | 0470-statistics-2.js |
| binStep | 30209 | 10 | — | 0470-statistics-2.js |
| statPoly | 30220 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30241 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30243 | 1 | — | 0470-statistics-2.js |
| statsNow | 30249 | 1 | — | 0470-statistics-2.js |
| statsWith | 30256 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30268 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30291 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30305 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31042 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31407 | 1 | — | 0480-tools-1.js |
| toolMatches | 31408 | 6 | — | 0480-tools-1.js |
| toolTexts | 31419 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31432 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31441 | 4 | — | 0480-tools-1.js |
| toolMoment | 31450 | 1 | — | 0480-tools-1.js |
| toolCopy | 31451 | 1 | — | 0480-tools-1.js |
| toolKeep | 31452 | 1 | — | 0480-tools-1.js |
| toolMemo | 31454 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31455 | 1 | — | 0480-tools-1.js |
| itApi | 31456 | 8 | — | 0480-tools-1.js |
| loadCAD | 31465 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31471 | 4 | — | 0480-tools-1.js |
| cadApi | 31475 | 12 | — | 0480-tools-1.js |
| openCAD | 31487 | 4 | — | 0480-tools-1.js |
| pickCad | 31493 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31518 | 8 | — | 0480-tools-1.js |
| cadArrived | 31526 | 26 | — | 0480-tools-1.js |
| loadAR | 31553 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31556 | 4 | — | 0480-tools-1.js |
| arApi | 31562 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31569 | 3 | — | 0480-tools-1.js |
| loadTech | 31575 | 4 | — | 0480-tools-1.js |
| jsonOf | 31579 | 1 | — | 0480-tools-1.js |
| techApi | 31580 | 23 | — | 0480-tools-1.js |
| openTech | 31603 | 3 | — | 0480-tools-1.js |
| addToolLine | 31608 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31622 | 1 | — | 0480-tools-1.js |
| itKindOf | 31627 | 15 | — | 0480-tools-1.js |
| itWork | 31642 | 4 | — | 0480-tools-1.js |
| itPreview | 31647 | 8 | — | 0480-tools-1.js |
| itCommit | 31656 | 8 | — | 0480-tools-1.js |
| updateItBand | 31667 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31683 | 3 | — | 0480-tools-1.js |
| useTool | 31686 | 11 | — | 0480-tools-1.js |
| toolRow | 31697 | 5 | — | 0480-tools-1.js |
| openTools | 31702 | 57 | — | 0480-tools-1.js |
| PH_CATS | 31768 | 2 | — | 0480-tools-1.js |
| PV | 31771 | 23 | — | 0480-tools-1.js |
| PHYS | 31796 | 144 | — | 0480-tools-1.js |
| sigDigits | 31941 | 8 | — | 0480-tools-1.js |
| sigRound | 31951 | 13 | — | 0480-tools-1.js |
| unitShow | 31965 | 1 | — | 0480-tools-1.js |
| supNum | 31966 | 1 | — | 0480-tools-1.js |
| unitDim | 31969 | 8 | — | 0480-tools-1.js |
| physValue | 31979 | 11 | — | 0480-tools-1.js |
| physParse | 31991 | 6 | — | 0480-tools-1.js |
| physSolve | 31998 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32038 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32239 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32240 | 1 | — | 0480-tools-1.js |
| prRng | 32243 | 5 | — | 0480-tools-1.js |
| prGcd | 32248 | 1 | — | 0480-tools-1.js |
| prQ | 32249 | 1 | — | 0480-tools-1.js |
| prQtext | 32250 | 1 | — | 0480-tools-1.js |
| prPoly | 32253 | 9 | — | 0480-tools-1.js |
| prMake | 32263 | 75 | — | 0480-tools-1.js |
| prSteps | 32339 | 1 | — | 0480-tools-1.js |
| prAsk | 32340 | 6 | — | 0480-tools-1.js |
| prAnswer | 32347 | 8 | — | 0480-tools-1.js |
| prParts | 32356 | 7 | — | 0480-tools-1.js |
| prJudge | 32364 | 23 | — | 0480-tools-1.js |
| prHint | 32388 | 11 | — | 0480-tools-1.js |
| prRedo | 32399 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32400 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32401 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32405 | 2 | — | 0480-tools-1.js |
| prIsIT | 32407 | 1 | — | 0480-tools-1.js |
| prSub | 32408 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32409 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32410 | 76 | — | 0480-tools-1.js |
| prAskIT | 32486 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32512 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32524 | 18 | — | 0480-tools-1.js |
| prHintIT | 32543 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32571 | 32 | — | 0480-tools-1.js |
| itGoName | 32719 | 6 | — | 0490-tools-2.js |
| itGo | 32725 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32730 | 23 | — | 0490-tools-2.js |
| openITIndex | 32753 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32767 | 13 | — | 0490-tools-2.js |
| prPrint | 32780 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32790 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32900 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32984 | 1 | — | 0490-tools-2.js |
| cardOf | 32993 | 1 | — | 0490-tools-2.js |
| levelName | 32994 | 1 | — | 0490-tools-2.js |
| openLearn | 32995 | 30 | — | 0490-tools-2.js |
| cardGraph | 33026 | 34 | — | 0490-tools-2.js |
| cardExample | 33063 | 18 | — | 0490-tools-2.js |
| cardSection | 33081 | 1 | — | 0490-tools-2.js |
| symLearned | 33098 | 1 | — | 0490-tools-2.js |
| symDictInto | 33099 | 26 | — | 0490-tools-2.js |
| symExample | 33127 | 5 | — | 0490-tools-2.js |
| symSlider | 33133 | 25 | — | 0490-tools-2.js |
| openSymCard | 33159 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33186 | 33 | — | 0490-tools-2.js |
| openCard | 33220 | 34 | — | 0490-tools-2.js |
| autoArgs | 33255 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33265 | 27 | — | 0490-tools-2.js |
| keyWhere | 33296 | 8 | — | 0490-tools-2.js |
| howShown | 33304 | 1 | — | 0490-tools-2.js |
| howGo | 33305 | 1 | — | 0490-tools-2.js |
| howRow | 33306 | 9 | — | 0490-tools-2.js |
| cardForLine | 33316 | 24 | — | 0490-tools-2.js |
| cardKeys | 33341 | 1 | — | 0490-tools-2.js |
| cardHow | 33346 | 7 | — | 0490-tools-2.js |
| lsE | 33354 | 1 | — | 0490-tools-2.js |
| lsS | 33355 | 1 | — | 0490-tools-2.js |
| lessonFill | 33366 | 10 | — | 0490-tools-2.js |
| prHow | 33377 | 1 | — | 0490-tools-2.js |
| unitSheet | 33380 | 10 | — | 0490-tools-2.js |
| newestLine | 33393 | 1 | — | 0490-tools-2.js |
| openToolId | 33394 | 1 | — | 0490-tools-2.js |
| open3dTry | 33395 | 7 | — | 0490-tools-2.js |
| needLine | 33402 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33403 | 36 | — | 0490-tools-2.js |
| openAppCard | 33439 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33458 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33463 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33471 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33483 | 8 | — | 0500-lists.js |
| openLists | 33491 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33501 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33560 | 2 | — | 0510-result-actions.js |
| copyActs | 33562 | 1 | — | 0510-result-actions.js |
| valueSheet | 33563 | 6 | — | 0510-result-actions.js |
| resultSheet | 33571 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33585 | 7 | — | 0510-result-actions.js |
| keepResult | 33597 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33764 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33966 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34003 | 10 | — | 0520-settings.js |
| fitBar | 34019 | 8 | — | 0520-settings.js |
| fitEntry | 34037 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34053 | 10 | — | 0520-settings.js |
| precisionSheet | 34064 | 14 | — | 0520-settings.js |
| cycle | 34078 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34104 | 5 | — | 0530-about.js |
| shareApp | 34110 | 6 | — | 0530-about.js |
| sendFeedback | 34118 | 9 | — | 0530-about.js |
| openAbout | 34127 | 51 | — | 0530-about.js |
| loadLicenses | 34179 | 10 | — | 0530-about.js |
| openLicenses | 34189 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34219 | 1 | — | 0540-pro.js |
| proPrompt | 34225 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34262 | 5 | — | 0540-pro.js |
| openTerms | 34270 | 1 | — | 0540-pro.js |
| cautionLine | 34276 | 4 | — | 0540-pro.js |
| joinSentences | 34281 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34286 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34298 | 1 | — | 0540-pro.js |
| PRO_LINE | 34300 | 24 | — | 0540-pro.js |
| PRO_INFO | 34325 | 32 | — | 0540-pro.js |
| proFeatures | 34361 | 7 | — | 0540-pro.js |
| proIco | 34391 | 6 | — | 0540-pro.js |
| freeFeatures | 34398 | 6 | — | 0540-pro.js |
| openPro | 34404 | 7 | — | 0540-pro.js |
| proStrip | 34415 | 18 | — | 0540-pro.js |
| fillPro | 34433 | 78 | — | 0540-pro.js |
| buyPro | 34511 | 4 | — | 0540-pro.js |
| restorePro | 34515 | 5 | — | 0540-pro.js |
| proChanged | 34521 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34537 | 30 | — | 0550-export.js |
| plainNumber | 34572 | 4 | — | 0550-export.js |
| clearHistImport | 34584 | 4 | histImport | 0550-export.js |
| importHistory | 34588 | 6 | histImport | 0550-export.js |
| csvContext | 34609 | 6 | — | 0550-export.js |
| readContext | 34615 | 13 | — | 0550-export.js |
| mapSnapshot | 34628 | 1 | — | 0550-export.js |
| fitFormOk | 34633 | 1 | — | 0550-export.js |
| histArith | 34639 | 28 | — | 0550-export.js |
| histValueOk | 34667 | 1 | — | 0550-export.js |
| histDec | 34675 | 1 | — | 0550-export.js |
| histKindCell | 34683 | 1 | — | 0550-export.js |
| histValueCell | 34690 | 1 | — | 0550-export.js |
| histSolFits | 34693 | 9 | — | 0550-export.js |
| histValueFits | 34705 | 21 | — | 0550-export.js |
| histToolFromFile | 34730 | 15 | — | 0550-export.js |
| histKeyExpr | 34746 | 1 | — | 0550-export.js |
| histFromComma | 34748 | 7 | — | 0550-export.js |
| histFromFile | 34759 | 6 | — | 0550-export.js |
| histExprFromFile | 34768 | 4 | — | 0550-export.js |
| histMinute | 34774 | 1 | — | 0550-export.js |
| histFileSame | 34787 | 23 | — | 0550-export.js |
| histAnswerKey | 34813 | 6 | — | 0550-export.js |
| histSameLine | 34822 | 2 | — | 0550-export.js |
| renumberRead | 34828 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34843 | 6 | — | 0550-export.js |
| parseHistoryFile | 34850 | 91 | — | 0550-export.js |
| histCsvKey | 34966 | 1 | — | 0550-export.js |
| readHistoryFile | 34975 | 85 | histPinned | 0550-export.js |
| historyFileText | 35064 | 1 | — | 0550-export.js |
| exportHistory | 35067 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35098 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35103 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35111 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35121 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35127 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35136 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35154 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35184 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35207 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35214 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35249 | 7 | — | 0570-back-pause.js |
| resetKeys | 35260 | 5 | — | 0570-back-pause.js |
| resetSheet | 35265 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35290 | 12 | — | 0570-back-pause.js |
| undoReady | 35304 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35308 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35310 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35313 | 6 | — | 0570-back-pause.js |
| resetAll | 35319 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35349 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35358 | 23 | — | 0570-back-pause.js |
| defsOf | 35381 | 1 | — | 0570-back-pause.js |
| namesGone | 35383 | 10 | — | 0570-back-pause.js |
| putBackLater | 35395 | 7 | — | 0570-back-pause.js |
| resetUndo | 35402 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35463 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35472 | 4 | — | 0570-back-pause.js |
| plainObj | 35476 | 1 | — | 0570-back-pause.js |
| keptInner | 35478 | 1 | — | 0570-back-pause.js |
| nameOk | 35480 | 1 | — | 0570-back-pause.js |
| textOk | 35481 | 1 | — | 0570-back-pause.js |
| defVarOk | 35482 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35483 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35486 | 2 | — | 0570-back-pause.js |
| backupValue | 35489 | 56 | — | 0570-back-pause.js |
| backupCheck | 35548 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35597 | 4 | — | 0570-back-pause.js |
| utf8Size | 35622 | 10 | — | 0570-back-pause.js |
| megabytes | 35632 | 1 | — | 0570-back-pause.js |
| groupedInt | 35633 | 1 | — | 0570-back-pause.js |
| backupOver | 35635 | 35 | — | 0570-back-pause.js |
| backupData | 35671 | 24 | — | 0570-back-pause.js |
| backupExport | 35695 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35732 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35746 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35764 | 13 | — | 0570-back-pause.js |
| backupArrived | 35778 | 7 | — | 0570-back-pause.js |
| backupSheet | 35786 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35816 | 1 | — | 0570-back-pause.js |
| defineEach | 35818 | 12 | — | 0570-back-pause.js |
| backupApply | 35830 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 35879 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35880 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35913 | 3 | — | 0580-boot.js |
| activeSkin | 35916 | 1 | — | 0580-boot.js |
| skinFace | 35918 | 6 | — | 0580-boot.js |
| openSettingAt | 35925 | 8 | — | 0580-boot.js |
| openThemes | 35934 | 5 | — | 0580-boot.js |
| closeSkinTip | 35944 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35945 | 21 | skinTip | 0580-boot.js |
| tellBars | 35969 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35979 | 7 | — | 0580-boot.js |
| addKeyHint | 35987 | 4 | — | 0580-boot.js |
| syncKeyHints | 35991 | 6 | — | 0580-boot.js |
| fitKeyHints | 35999 | 13 | — | 0580-boot.js |
| applyTheme | 36013 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36044 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36068 | 20 | — | 0580-boot.js |
| chooseLanguage | 36091 | 5 | — | 0580-boot.js |
| langAutoLabel | 36097 | 5 | — | 0580-boot.js |
| langAutoNote | 36102 | 1 | — | 0580-boot.js |
| setLanguage | 36103 | 25 | — | 0580-boot.js |
| boot | 36152 | 28 | — | 0580-boot.js |
| startupMark | 36185 | 8 | — | 0580-boot.js |
| startEngine | 36193 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
