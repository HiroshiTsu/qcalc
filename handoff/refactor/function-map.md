# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,072、ページの関数の一番上の関数 1,576、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22433 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30198 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29240 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23806 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22177 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5076 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27103 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25227 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 16000 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33631 | 202 | settings | 0520-settings.js |
| openPlot | 13143 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21263 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24445 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31907 | 191 | tools | 0480-tools-1.js |
| openWhole | 8689 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18586 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20257 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19348 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16223 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21055 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30935 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28841 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10958 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25534 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31665 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16788 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15745 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15500 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13820 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20729 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11120 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1538 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2528 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27333 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1410 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10422 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1545 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2034 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2269 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25707 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7843 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2493 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25835 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29114 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1542 | 45 | 2 | keepLine, releaseKept |
| histSel | 1518 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1547 | 7 | 2 | liveCell, liveCellOff |
| page | 1829 | 7 | 2 | setPage, settingsChanged |
| sugData | 12000 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35700 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1518 | 4 | 2 | closeNews, showNews |
| memory | 1520 | 4 | 2 | memAdd, memOp |
| fromBand | 1548 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5053 | 3 | 2 | commit, commitWork |
| stopping | 5053 | 3 | 2 | commit, commitWork |
| skinTip | 35765 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1518 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1547 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1618 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1546 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5053 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11460 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12000 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34447 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3096 | 11 | 1 | startEngine |
| ansNos | 1427 | 8 | 1 | setAnsNos |
| PRO | 986 | 6 | 1 | proChanged |
| keysFolded | 2078 | 6 | 1 | foldKeys |
| dualKeys | 2034 | 5 | 1 | applyDualKeys |
| histTouching | 1561 | 4 | 1 | histTouchEnd |
| rpnKeys | 1987 | 4 | 1 | buildKeypad |
| digitsSeen | 26548 | 4 | 1 | digitsMark |
| histReveal | 1551 | 3 | 1 | revealHistLine |
| pinch | 1678 | 3 | 1 | bindPinch |
| engineName | 33960 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1546 | 2 | 1 | showPreview |
| progEl | 2206 | 2 | 1 | progBand |
| previewTimer | 3096 | 2 | 1 | exprChanged |
| busyTimer | 5053 | 2 | 1 | commitWork |
| flashTimer | 5347 | 2 | 1 | flashRecorded |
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
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 865 | 13 | — | 0050-number-format.js |
| commaMath | 879 | 17 | — | 0050-number-format.js |
| decSign | 897 | 1 | — | 0050-number-format.js |
| digitSpaces | 909 | 21 | — | 0050-number-format.js |
| groupedRun | 933 | 11 | — | 0050-number-format.js |
| formatProblem | 945 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 987 | 8 | — | 0060-pro.js |
| proOffered | 995 | 1 | — | 0060-pro.js |
| hasPro | 996 | 1 | — | 0060-pro.js |
| proGate | 1067 | 6 | — | 0060-pro.js |
| maxPrecision | 1073 | 1 | — | 0060-pro.js |
| try3dLeft | 1083 | 4 | — | 0060-pro.js |
| can3d | 1087 | 1 | — | 0060-pro.js |
| may3d | 1089 | 1 | — | 0060-pro.js |
| open3dOk | 1091 | 6 | — | 0060-pro.js |
| startTry3d | 1097 | 6 | — | 0060-pro.js |
| endTry3d | 1104 | 7 | — | 0060-pro.js |
| showTry3d | 1111 | 1 | — | 0060-pro.js |
| trycadLeft | 1116 | 1 | — | 0060-pro.js |
| trycadMark | 1120 | 1 | — | 0060-pro.js |
| trycadWasOn | 1121 | 1 | — | 0060-pro.js |
| cadOk | 1122 | 12 | — | 0060-pro.js |
| endTrycad | 1134 | 6 | — | 0060-pro.js |
| left3d | 1142 | 6 | — | 0060-pro.js |
| reviewApi | 1172 | 4 | — | 0060-pro.js |
| reviewRec | 1176 | 1 | — | 0060-pro.js |
| installTime | 1184 | 6 | — | 0060-pro.js |
| reviewWhy | 1191 | 22 | — | 0060-pro.js |
| reviewMoment | 1214 | 6 | — | 0060-pro.js |
| askReview | 1220 | 6 | — | 0060-pro.js |
| reviewNote | 1226 | 1 | — | 0060-pro.js |
| noteUse | 1232 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1237 | 9 | — | 0060-pro.js |
| reviewDone | 1247 | 7 | — | 0060-pro.js |
| decimalsOnly | 1261 | 1 | — | 0060-pro.js |
| optsFor | 1262 | 4 | — | 0060-pro.js |
| addNotes | 1269 | 4 | — | 0060-pro.js |
| exactBeside | 1276 | 4 | — | 0060-pro.js |
| plainerForms | 1280 | 16 | — | 0060-pro.js |
| engineOpts | 1296 | 7 | — | 0060-pro.js |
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
| symPage | 1948 | 22 | — | 0080-elements-1.js |
| symFields | 1971 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1988 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2036 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2059 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2060 | 12 | — | 0080-elements-1.js |
| foldKeys | 2079 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2095 | 35 | — | 0080-elements-1.js |
| setPage | 2130 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2143 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2156 | 9 | — | 0080-elements-1.js |
| progOn | 2176 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2177 | 4 | — | 0080-elements-1.js |
| progType | 2182 | 7 | — | 0080-elements-1.js |
| progInt | 2190 | 5 | — | 0080-elements-1.js |
| progParts | 2195 | 11 | — | 0080-elements-1.js |
| progBand | 2207 | 10 | progEl | 0080-elements-1.js |
| progSave | 2217 | 1 | — | 0080-elements-1.js |
| rpnClean | 2233 | 9 | — | 0080-elements-1.js |
| rpnItem | 2243 | 8 | — | 0080-elements-1.js |
| rpnLine | 2252 | 1 | — | 0080-elements-1.js |
| rpnFill | 2254 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2261 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2268 | 1 | — | 0080-elements-1.js |
| rpnSave | 2270 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2271 | 1 | — | 0080-elements-1.js |
| rpnKey | 2275 | 7 | — | 0080-elements-1.js |
| rpnArg | 2285 | 14 | — | 0080-elements-1.js |
| rpnWork | 2302 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2312 | 1 | — | 0080-elements-1.js |
| rpnTake | 2313 | 15 | — | 0080-elements-1.js |
| rpnOp | 2328 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2353 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2364 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2375 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2381 | 7 | — | 0080-elements-1.js |
| rpnShown | 2392 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2405 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2436 | 6 | — | 0080-elements-1.js |
| progRefresh | 2443 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2448 | 37 | — | 0080-elements-1.js |
| offerUndo | 2494 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2499 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2517 | 8 | — | 0080-elements-1.js |
| tgt | 2529 | 1 | — | 0080-elements-1.js |
| targetChanged | 2530 | 1 | — | 0080-elements-1.js |
| boxSelected | 2532 | 1 | — | 0080-elements-1.js |
| insert | 2533 | 32 | — | 0080-elements-1.js |
| naturalKey | 2570 | 17 | — | 0080-elements-1.js |
| naturalMove | 2589 | 11 | — | 0080-elements-1.js |
| mlOn | 2607 | 1 | — | 0080-elements-1.js |
| mlLoad | 2608 | 10 | — | 0080-elements-1.js |
| mlSetup | 2619 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2648 | 1 | — | 0080-elements-1.js |
| mlFromField | 2651 | 12 | — | 0080-elements-1.js |
| mlChanged | 2664 | 12 | — | 0080-elements-1.js |
| mlTidy | 2679 | 5 | — | 0080-elements-1.js |
| mlWords | 2685 | 5 | — | 0080-elements-1.js |
| mlTeX | 2695 | 15 | — | 0080-elements-1.js |
| mlInsert | 2711 | 11 | — | 0080-elements-1.js |
| mlAction | 2723 | 9 | — | 0080-elements-1.js |
| action | 2732 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2822 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2940 | 14 | — | 0080-elements-1.js |
| autosize | 2954 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2976 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2983 | 15 | — | 0080-elements-1.js |
| revealX | 2998 | 15 | — | 0080-elements-1.js |
| focusExpr | 3013 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3031 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3063 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3079 | 7 | — | 0090-elements-2.js |
| normalizeField | 3086 | 7 | — | 0090-elements-2.js |
| noteField | 3103 | 9 | — | 0090-elements-2.js |
| stepField | 3112 | 13 | — | 0090-elements-2.js |
| syncTyping | 3127 | 1 | — | 0090-elements-2.js |
| exprChanged | 3128 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3149 | 1 | — | 0090-elements-2.js |
| updateMathView | 3153 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3183 | 8 | — | 0090-elements-2.js |
| mathMarks | 3194 | 9 | — | 0090-elements-2.js |
| naturalSource | 3206 | 8 | — | 0090-elements-2.js |
| revealAt | 3214 | 10 | — | 0090-elements-2.js |
| revealIn | 3225 | 5 | — | 0090-elements-2.js |
| inputNotes | 3262 | 80 | — | 0090-elements-2.js |
| withNotes | 3343 | 10 | — | 0090-elements-2.js |
| previewFor | 3355 | 25 | — | 0090-elements-2.js |
| runPreview | 3380 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3417 | 16 | — | 0090-elements-2.js |
| shownText | 3434 | 6 | — | 0090-elements-2.js |
| displayResult | 3440 | 6 | — | 0090-elements-2.js |
| copyResultText | 3448 | 5 | — | 0090-elements-2.js |
| latexOf | 3456 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3490 | 20 | — | 0090-elements-2.js |
| ungroupText | 3512 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3518 | 4 | — | 0090-elements-2.js |
| resultText | 3522 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3533 | 40 | — | 0090-elements-2.js |
| supText | 3586 | 1 | — | 0090-elements-2.js |
| topApprox | 3588 | 13 | — | 0090-elements-2.js |
| resultLines | 3602 | 7 | — | 0090-elements-2.js |
| hasUnits | 3610 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3615 | 7 | — | 0090-elements-2.js |
| numberNodes | 3625 | 41 | — | 0090-elements-2.js |
| plainInto | 3667 | 13 | — | 0090-elements-2.js |
| groupText | 3686 | 14 | — | 0090-elements-2.js |
| mathWords | 3704 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3768 | 8 | — | 0090-elements-2.js |
| mjLoad | 3782 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3802 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3839 | 7 | — | 0090-elements-2.js |
| showResult | 3846 | 20 | — | 0090-elements-2.js |
| fitLines | 3868 | 27 | — | 0090-elements-2.js |
| mathResult | 3901 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4041 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4042 | 6 | — | 0090-elements-2.js |
| endsOpen | 4049 | 1 | — | 0090-elements-2.js |
| localMessage | 4050 | 13 | — | 0090-elements-2.js |
| sayable | 4071 | 1 | — | 0090-elements-2.js |
| POLE | 4072 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4073 | 1 | — | 0090-elements-2.js |
| typedCall | 4075 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4086 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4099 | 1 | — | 0100-giac-1.js |
| casKind | 4100 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4119 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4131 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4141 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4151 | 10 | — | 0100-giac-1.js |
| casHint | 4162 | 13 | — | 0100-giac-1.js |
| casLoad | 4178 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4182 | 9 | — | 0100-giac-1.js |
| casFailText | 4193 | 1 | — | 0100-giac-1.js |
| casPlain | 4200 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4201 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4206 | 6 | — | 0100-giac-1.js |
| casSame | 4214 | 5 | — | 0100-giac-1.js |
| casNum | 4235 | 6 | — | 0100-giac-1.js |
| casClose | 4243 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4248 | 1 | — | 0100-giac-1.js |
| listOf | 4249 | 1 | — | 0100-giac-1.js |
| casCheck | 4250 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4358 | 5 | — | 0100-giac-1.js |
| casDefinite | 4368 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4420 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4452 | 23 | — | 0100-giac-1.js |
| topSplit | 4476 | 9 | — | 0100-giac-1.js |
| casAngled | 4491 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4497 | 12 | — | 0100-giac-1.js |
| casTry | 4509 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4644 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4663 | 65 | — | 0100-giac-1.js |
| topArgs | 4729 | 10 | — | 0100-giac-1.js |
| engineForm | 4743 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4744 | 77 | — | 0100-giac-1.js |
| exactAgain | 4832 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4843 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4880 | 15 | — | 0100-giac-1.js |
| quantityName | 4895 | 1 | — | 0100-giac-1.js |
| dimText | 4897 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4909 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4914 | 25 | — | 0100-giac-1.js |
| showPreview | 4947 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4959 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4960 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4961 | 36 | — | 0100-giac-1.js |
| inchHint | 5000 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5011 | 1 | — | 0100-giac-1.js |
| symbolNote | 5014 | 20 | — | 0100-giac-1.js |
| inchNote | 5034 | 11 | — | 0100-giac-1.js |
| cutMessage | 5046 | 6 | — | 0100-giac-1.js |
| commit | 5064 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5076 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5341 | 1 | — | 0100-giac-1.js |
| keptStale | 5342 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5344 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5348 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5355 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5399 | 19 | — | 0100-giac-1.js |
| releaseKept | 5420 | 31 | kept | 0100-giac-1.js |
| keptCut | 5456 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5504 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5527 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5537 | 16 | — | 0100-giac-1.js |
| definitionMade | 5553 | 27 | — | 0100-giac-1.js |
| setInput | 5580 | 8 | — | 0100-giac-1.js |
| hasAns | 5594 | 1 | — | 0110-giac-2.js |
| ansResolved | 5595 | 13 | — | 0110-giac-2.js |
| ansAgain | 5613 | 22 | ansLater | 0110-giac-2.js |
| announce | 5658 | 7 | — | 0110-giac-2.js |
| formBoxes | 5691 | 1 | — | 0110-giac-2.js |
| cfRow | 5693 | 1 | — | 0110-giac-2.js |
| cfCol | 5694 | 1 | — | 0110-giac-2.js |
| cfOp | 5695 | 1 | — | 0110-giac-2.js |
| cfBig | 5696 | 1 | — | 0110-giac-2.js |
| cfT | 5697 | 1 | — | 0110-giac-2.js |
| cfLbl | 5698 | 1 | — | 0110-giac-2.js |
| textWidth | 5798 | 1 | — | 0110-giac-2.js |
| cfTeX | 5800 | 1 | — | 0110-giac-2.js |
| renderTeX | 5801 | 4 | — | 0110-giac-2.js |
| scanBox | 5809 | 11 | — | 0110-giac-2.js |
| boxText | 5821 | 5 | — | 0110-giac-2.js |
| isName | 5826 | 1 | — | 0110-giac-2.js |
| asUnknown | 5829 | 5 | — | 0110-giac-2.js |
| formUnknown | 5837 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5839 | 9 | — | 0110-giac-2.js |
| formVar | 5849 | 5 | — | 0110-giac-2.js |
| formValue | 5854 | 10 | — | 0110-giac-2.js |
| eqNames | 5865 | 4 | — | 0110-giac-2.js |
| countEq | 5869 | 1 | — | 0110-giac-2.js |
| formProblems | 5871 | 36 | — | 0110-giac-2.js |
| formMissing | 5908 | 9 | — | 0110-giac-2.js |
| openForm | 5918 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6039 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6101 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6125 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6175 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6179 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6214 | 7 | — | 0110-giac-2.js |
| showCellPos | 6221 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6226 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6254 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6264 | 1 | — | 0110-giac-2.js |
| buildEquations | 6265 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6299 | 2 | — | 0110-giac-2.js |
| removeEquation | 6301 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6312 | 6 | — | 0110-giac-2.js |
| eqSide | 6319 | 5 | — | 0110-giac-2.js |
| solveExpr | 6324 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6338 | 4 | — | 0110-giac-2.js |
| closeForm | 6342 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6354 | 4 | — | 0110-giac-2.js |
| focusBox | 6361 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6370 | 11 | — | 0110-giac-2.js |
| formEnter | 6384 | 17 | — | 0110-giac-2.js |
| formChanged | 6401 | 63 | — | 0110-giac-2.js |
| revealResult | 6468 | 14 | — | 0110-giac-2.js |
| formInsert | 6483 | 17 | — | 0110-giac-2.js |
| formCalculate | 6500 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6533 | 8 | — | 0110-giac-2.js |
| formRestore | 6541 | 8 | — | 0110-giac-2.js |
| formRemember | 6550 | 19 | — | 0110-giac-2.js |
| keepDraft | 6572 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6577 | 5 | — | 0110-giac-2.js |
| formStep | 6583 | 14 | — | 0110-giac-2.js |
| formClear | 6597 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6608 | 23 | — | 0110-giac-2.js |
| matrixCells | 6632 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6642 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6655 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6672 | 11 | — | 0110-giac-2.js |
| pasteValue | 6685 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6693 | 10 | — | 0110-giac-2.js |
| pastedValues | 6704 | 12 | — | 0110-giac-2.js |
| pasteText | 6718 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6724 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6791 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6800 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6829 | 27 | — | 0110-giac-2.js |
| parseBlock | 6856 | 17 | — | 0110-giac-2.js |
| formPaste | 6873 | 42 | — | 0110-giac-2.js |
| splitTop | 6917 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6928 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6971 | 8 | — | 0110-giac-2.js |
| hasX | 6985 | 1 | — | 0110-giac-2.js |
| hasVar | 6986 | 1 | — | 0110-giac-2.js |
| r6 | 6987 | 1 | — | 0110-giac-2.js |
| eqVars | 6988 | 4 | — | 0110-giac-2.js |
| formGraphable | 6992 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7012 | 11 | — | 0110-giac-2.js |
| around | 7023 | 1 | — | 0110-giac-2.js |
| pairText | 7024 | 1 | — | 0110-giac-2.js |
| formGraph | 7025 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7109 | 11 | — | 0120-giac-3.js |
| plotSystem | 7121 | 15 | — | 0120-giac-3.js |
| matrixRows | 7147 | 15 | — | 0120-giac-3.js |
| graphRoute | 7162 | 32 | — | 0120-giac-3.js |
| graphOf | 7194 | 23 | — | 0120-giac-3.js |
| graphLabel | 7218 | 2 | — | 0120-giac-3.js |
| plottable | 7225 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7234 | 1 | — | 0120-giac-3.js |
| beforeClose | 7236 | 4 | — | 0120-giac-3.js |
| selectBox | 7242 | 17 | — | 0120-giac-3.js |
| firstPart | 7261 | 5 | — | 0120-giac-3.js |
| referenceParts | 7279 | 1 | — | 0120-giac-3.js |
| referenceText | 7280 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7281 | 1 | — | 0120-giac-3.js |
| lineRefs | 7283 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7284 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7306 | 16 | — | 0120-giac-3.js |
| rowValue | 7327 | 7 | — | 0120-giac-3.js |
| insertText | 7337 | 7 | — | 0120-giac-3.js |
| wrapValue | 7344 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7358 | 7 | — | 0120-giac-3.js |
| roundHowText | 7366 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7372 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7397 | 4 | — | 0120-giac-3.js |
| halfUlp | 7402 | 5 | — | 0120-giac-3.js |
| keptValue | 7414 | 7 | — | 0120-giac-3.js |
| applyUnc | 7423 | 10 | — | 0120-giac-3.js |
| settlePM | 7437 | 1 | — | 0120-giac-3.js |
| settleUnc | 7442 | 21 | — | 0120-giac-3.js |
| pmRight | 7481 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7482 | 1 | — | 0120-giac-3.js |
| lossKind | 7483 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7498 | 1 | — | 0120-giac-3.js |
| lossFound | 7501 | 17 | — | 0120-giac-3.js |
| settleLoss | 7520 | 31 | — | 0120-giac-3.js |
| lossPreview | 7553 | 6 | — | 0120-giac-3.js |
| decParts | 7561 | 6 | — | 0120-giac-3.js |
| sigDigits | 7568 | 1 | — | 0120-giac-3.js |
| roundSig | 7570 | 12 | — | 0120-giac-3.js |
| decAgree | 7583 | 7 | — | 0120-giac-3.js |
| curPrecision | 7591 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7595 | 1 | — | 0120-giac-3.js |
| ansBack | 7611 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7630 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7633 | 1 | — | 0120-giac-3.js |
| bigTried | 7634 | 1 | — | 0120-giac-3.js |
| hpGet | 7635 | 1 | — | 0120-giac-3.js |
| selUnc | 7639 | 5 | — | 0120-giac-3.js |
| lineUsable | 7645 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7647 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7651 | 5 | — | 0120-giac-3.js |
| refApprox | 7657 | 10 | — | 0120-giac-3.js |
| refineRefs | 7671 | 30 | — | 0120-giac-3.js |
| lineAgain | 7706 | 1 | — | 0120-giac-3.js |
| bigExact | 7707 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7749 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7761 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7767 | 4 | — | 0120-giac-3.js |
| insertResult | 7772 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7810 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7819 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7821 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7827 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7828 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7836 | 1 | — | 0120-giac-3.js |
| renderHistory | 7844 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7883 | 4 | — | 0120-giac-3.js |
| drawOlder | 7887 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7902 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7906 | 12 | — | 0120-giac-3.js |
| historyItem | 7919 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7982 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8008 | 16 | — | 0120-giac-3.js |
| oneItems | 8029 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8030 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8031 | 11 | — | 0120-giac-3.js |
| oneLines | 8042 | 14 | — | 0120-giac-3.js |
| edgeFade | 8058 | 6 | — | 0120-giac-3.js |
| fadeSel | 8068 | 1 | — | 0120-giac-3.js |
| fadesIn | 8069 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8082 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8091 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8117 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8168 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8169 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8177 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8211 | 89 | — | 0120-giac-3.js |
| functionOfX | 8303 | 8 | — | 0120-giac-3.js |
| outerParens | 8312 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8331 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8390 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8400 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8410 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8423 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8427 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8439 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8450 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8453 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8473 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8479 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8480 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8487 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8514 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8534 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8647 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8689 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8878 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8943 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8975 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8995 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10107 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10119 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10142 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10145 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10149 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10166 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10167 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10179 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10190 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10252 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10291 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10406 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10448 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10455 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10456 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10469 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10470 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10471 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10477 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10503 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10511 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10577 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10619 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10628 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10637 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10646 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10656 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10670 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10686 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10691 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10703 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10704 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10705 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10707 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10710 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10717 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10729 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10730 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10732 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10741 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10744 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10755 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10756 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10773 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10788 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10789 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10791 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10838 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10856 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10864 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10885 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10886 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10897 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10910 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10944 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10958 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11112 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11121 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11139 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11148 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11169 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11175 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11196 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11202 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11212 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11227 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11259 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11264 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11303 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11322 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11366 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11433 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11441 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11461 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11466 | 14 | — | 0160-examples.js |
| runStarter | 11480 | 6 | nextOpts | 0160-examples.js |
| useExample | 11630 | 5 | — | 0160-examples.js |
| openExamples | 11635 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11669 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11704 | 7 | — | 0170-catalogs.js |
| catName | 11748 | 1 | — | 0170-catalogs.js |
| openCatalog | 11867 | 73 | — | 0170-catalogs.js |
| catalogRow | 11940 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11973 | 11 | — | 0170-catalogs.js |
| useItem | 11984 | 5 | — | 0170-catalogs.js |
| unitText | 12026 | 5 | — | 0170-catalogs.js |
| loadSugData | 12031 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12038 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12066 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12082 | 15 | — | 0170-catalogs.js |
| unitsIn | 12099 | 14 | — | 0170-catalogs.js |
| unitNote | 12113 | 1 | — | 0170-catalogs.js |
| conversionChips | 12115 | 13 | — | 0170-catalogs.js |
| nameChips | 12130 | 40 | — | 0170-catalogs.js |
| unitCategory | 12171 | 4 | — | 0170-catalogs.js |
| showSuggest | 12175 | 11 | — | 0170-catalogs.js |
| applySuggest | 12187 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12208 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12250 | 62 | — | 0170-catalogs.js |
| argContext | 12317 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12335 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12371 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12399 | 1 | — | 0180-plot.js |
| topParts | 12401 | 12 | — | 0180-plot.js |
| topEquals | 12414 | 9 | — | 0180-plot.js |
| lineItems | 12426 | 28 | — | 0180-plot.js |
| equal2dKey | 12458 | 1 | — | 0180-plot.js |
| equal2dFor | 12459 | 9 | — | 0180-plot.js |
| plotItems | 12468 | 7 | — | 0180-plot.js |
| itemDefines | 12478 | 1 | — | 0180-plot.js |
| boxKind | 12492 | 1 | — | 0180-plot.js |
| tRange | 12494 | 1 | — | 0180-plot.js |
| sampleCurve | 12496 | 27 | — | 0180-plot.js |
| marchCells | 12525 | 48 | — | 0180-plot.js |
| gridAxis | 12573 | 1 | — | 0180-plot.js |
| computeImplicit | 12575 | 50 | — | 0180-plot.js |
| implicitWindow | 12626 | 8 | — | 0180-plot.js |
| shownExpr | 12637 | 1 | — | 0180-plot.js |
| setItems | 12638 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12678 | 1 | — | 0190-sliders.js |
| sliderLetters | 12680 | 13 | — | 0190-sliders.js |
| withSliders | 12694 | 4 | — | 0190-sliders.js |
| sliderOf | 12701 | 9 | — | 0190-sliders.js |
| sliderSet | 12710 | 5 | — | 0190-sliders.js |
| sliderNum | 12716 | 5 | — | 0190-sliders.js |
| sliderValues | 12721 | 5 | — | 0190-sliders.js |
| sliderShown | 12726 | 1 | — | 0190-sliders.js |
| sliderBox | 12729 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12855 | 22 | — | 0190-sliders.js |
| sliderGif | 12879 | 39 | — | 0190-sliders.js |
| frameWithBand | 12919 | 12 | — | 0190-sliders.js |
| closedCurve | 12933 | 6 | — | 0190-sliders.js |
| selfCrossings | 12945 | 35 | — | 0190-sliders.js |
| crossesItself | 12980 | 38 | — | 0190-sliders.js |
| overlapShare | 13021 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13057 | 1 | — | 0190-sliders.js |
| curveValue | 13058 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13072 | 23 | — | 0190-sliders.js |
| computeCurves | 13095 | 9 | — | 0190-sliders.js |
| curvesBox | 13105 | 8 | — | 0190-sliders.js |
| drawCurves | 13113 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13133 | 10 | — | 0190-sliders.js |
| openPlot | 13143 | 197 | — | 0190-sliders.js |
| openPlotWith | 13348 | 30 | — | 0190-sliders.js |
| askEngine | 13384 | 4 | — | 0190-sliders.js |
| numValue | 13392 | 4 | — | 0190-sliders.js |
| exactText | 13397 | 4 | — | 0190-sliders.js |
| applyPending | 13402 | 45 | — | 0190-sliders.js |
| compute | 13447 | 92 | — | 0190-sliders.js |
| autoView | 13539 | 50 | — | 0190-sliders.js |
| ctlRoom | 13590 | 4 | — | 0190-sliders.js |
| withoutRoom | 13595 | 5 | — | 0190-sliders.js |
| gifRoom | 13601 | 5 | — | 0190-sliders.js |
| niceStep | 13606 | 6 | — | 0190-sliders.js |
| engineNum | 13613 | 3 | — | 0190-sliders.js |
| fmt | 13617 | 7 | — | 0190-sliders.js |
| gridValues | 13626 | 8 | — | 0190-sliders.js |
| viewOk | 13635 | 4 | — | 0190-sliders.js |
| draw | 13639 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13750 | 27 | — | 0190-sliders.js |
| shortValue | 13779 | 10 | — | 0190-sliders.js |
| zoom | 13789 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13820 | 134 | — | 0190-sliders.js |
| showPoint | 13954 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13980 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14029 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14030 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14035 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14051 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14055 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14056 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14071 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14098 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14108 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14129 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14185 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14188 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14197 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14208 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14219 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14230 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14254 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14267 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14288 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14295 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14302 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14321 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14341 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14354 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14383 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14388 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14401 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14409 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14411 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14430 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14453 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14459 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14466 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14485 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14511 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14523 | 12 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14535 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14537 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14542 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14548 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14549 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14551 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14552 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14558 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14575 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14602 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14670 | 56 | — | 0230-area.js |
| syncAreaBox | 14727 | 8 | — | 0230-area.js |
| setAreaOpen | 14737 | 11 | — | 0230-area.js |
| revToggled | 14750 | 11 | — | 0230-area.js |
| revFailed | 14769 | 6 | — | 0230-area.js |
| revLit | 14775 | 1 | — | 0230-area.js |
| revTo3d | 14776 | 25 | — | 0230-area.js |
| revHint | 14803 | 5 | — | 0230-area.js |
| revReady | 14810 | 7 | — | 0230-area.js |
| buildShapes | 14821 | 27 | — | 0230-area.js |
| buildShapes2d | 14848 | 1 | — | 0230-area.js |
| drawShape2d | 14851 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14862 | 19 | — | 0230-area.js |
| areaG | 14881 | 1 | — | 0230-area.js |
| areaTyped | 14885 | 1 | — | 0230-area.js |
| areaPairChanged | 14886 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14953 | 16 | — | 0230-area.js |
| findCrossings | 14973 | 34 | — | 0230-area.js |
| crossingsOver | 15010 | 12 | — | 0230-area.js |
| niceNumber | 15024 | 14 | — | 0230-area.js |
| short | 15038 | 1 | — | 0230-area.js |
| numberPart | 15040 | 4 | — | 0230-area.js |
| splitRoots | 15045 | 8 | — | 0230-area.js |
| computeArea | 15056 | 10 | — | 0230-area.js |
| areaKey | 15067 | 4 | — | 0230-area.js |
| showAreaMode | 15071 | 7 | — | 0230-area.js |
| setAreaMode | 15078 | 11 | — | 0230-area.js |
| revealArea | 15090 | 9 | — | 0230-area.js |
| computeAreaOnly | 15100 | 75 | — | 0230-area.js |
| seriesY | 15177 | 11 | — | 0230-area.js |
| drawArea | 15188 | 88 | — | 0230-area.js |
| fmtK | 15277 | 5 | — | 0230-area.js |
| revState | 15283 | 4 | — | 0230-area.js |
| revUndoable | 15287 | 12 | — | 0230-area.js |
| revRestore | 15299 | 7 | — | 0230-area.js |
| revOpen | 15307 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15326 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15327 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15329 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15334 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15344 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15347 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15360 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15394 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15401 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15409 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15429 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15439 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15443 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15498 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15500 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15638 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15665 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15745 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15889 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15921 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15934 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15950 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15951 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15953 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15965 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15978 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15985 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15989 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16000 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16206 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16223 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16389 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16407 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16410 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16434 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16454 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16461 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16486 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16499 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16565 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16679 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16714 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16727 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16757 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16779 | 1 | — | 0260-volume.js |
| shapeTo3d | 16781 | 7 | — | 0260-volume.js |
| buildVolume3d | 16788 | 143 | — | 0260-volume.js |
| volumeAuto | 16933 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16945 | 6 | — | 0260-volume.js |
| drawSphere | 16953 | 25 | — | 0260-volume.js |
| clearVolume | 16979 | 8 | — | 0260-volume.js |
| setVolumeShade | 16989 | 15 | — | 0260-volume.js |
| solidNow | 17012 | 7 | — | 0260-volume.js |
| showSolidValues | 17019 | 17 | — | 0260-volume.js |
| solidRefresh | 17037 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17042 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17049 | 30 | — | 0260-volume.js |
| volumeSetup | 17080 | 10 | — | 0260-volume.js |
| realRegion | 17100 | 9 | — | 0260-volume.js |
| findRealRegion | 17109 | 58 | — | 0260-volume.js |
| signChanges | 17168 | 9 | — | 0260-volume.js |
| polar | 17177 | 1 | — | 0260-volume.js |
| regionExpr | 17180 | 6 | — | 0260-volume.js |
| regionNumeric | 17188 | 10 | — | 0260-volume.js |
| regionDigits | 17199 | 1 | — | 0260-volume.js |
| regionExact | 17205 | 1 | — | 0260-volume.js |
| regionIntegral | 17208 | 9 | — | 0260-volume.js |
| aboutValue | 17218 | 1 | — | 0260-volume.js |
| computeVolume | 17221 | 32 | — | 0260-volume.js |
| encOffer | 17256 | 9 | — | 0260-volume.js |
| computeSurface | 17267 | 64 | — | 0260-volume.js |
| encD | 17354 | 1 | — | 0260-volume.js |
| encGrid | 17356 | 5 | — | 0260-volume.js |
| encParts | 17362 | 22 | — | 0260-volume.js |
| encEdge | 17386 | 14 | — | 0260-volume.js |
| nearSimples | 17401 | 12 | — | 0260-volume.js |
| nearSimple | 17413 | 1 | — | 0260-volume.js |
| shiftSq | 17415 | 1 | — | 0260-volume.js |
| encValues | 17417 | 1 | — | 0260-volume.js |
| encRound | 17419 | 39 | — | 0260-volume.js |
| encRect | 17460 | 33 | — | 0260-volume.js |
| encSum | 17495 | 28 | — | 0260-volume.js |
| encNumeric | 17525 | 6 | — | 0260-volume.js |
| encText | 17532 | 12 | — | 0260-volume.js |
| encExpr | 17546 | 13 | — | 0260-volume.js |
| encIntegral | 17561 | 20 | — | 0260-volume.js |
| encRegion | 17584 | 34 | — | 0260-volume.js |
| computeEnclosed | 17619 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17709 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17710 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17724 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17741 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17743 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17842 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17914 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17931 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17931 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17933 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17940 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17955 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17963 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17969 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18003 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18013 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18025 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18109 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18115 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18133 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18206 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18208 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18217 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18242 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18273 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18339 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18359 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18372 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18383 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18384 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18390 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18440 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18441 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18447 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18471 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18480 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18511 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18518 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18521 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18528 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18546 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18550 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18573 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18580 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18585 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18586 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18766 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18779 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18829 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18837 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18853 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18887 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18905 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18906 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18913 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18919 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18931 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18936 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18951 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18970 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18991 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19041 | 10 | — | 0290-3d-plot-1.js |
| labText | 19052 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19055 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19056 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19067 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19082 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19087 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19106 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19121 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19150 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19152 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19154 | 1 | — | 0290-3d-plot-1.js |
| digits | 19156 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19166 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19170 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19177 | 29 | — | 0290-3d-plot-1.js |
| digText | 19207 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19216 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19218 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19220 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19224 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19236 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19316 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19325 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19341 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19348 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19517 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19544 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19573 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19594 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19606 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19619 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19632 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19692 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19695 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19724 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19802 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19833 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19875 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19921 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19928 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19934 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19943 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19948 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19954 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19955 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19956 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19960 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19961 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19962 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19970 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20022 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20046 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20103 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20133 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20164 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20188 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20195 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20250 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20257 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20468 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20487 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20530 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20533 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20534 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20536 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20540 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20546 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20661 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20709 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20729 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20864 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20877 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20934 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21055 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21220 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21263 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21463 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21484 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21486 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21497 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21516 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21547 | 1 | — | 0310-3d-plot-3.js |
| pp | 21549 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21552 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21559 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21569 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21576 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21614 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21654 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21662 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21669 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21699 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21701 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21708 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21725 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21739 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21814 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21929 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21999 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22028 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22081 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22106 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22165 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22177 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22429 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22433 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23216 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23229 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23250 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23281 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23501 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23502 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23504 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23513 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23514 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23516 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23519 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23520 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23526 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23537 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23538 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23551 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23584 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23596 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23616 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23639 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23663 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23684 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23699 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23719 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23744 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23754 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23777 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23806 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24330 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24336 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24338 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24357 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24415 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24419 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24425 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24433 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24445 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24647 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24650 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24653 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24654 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24655 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24681 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24688 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24700 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24709 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24729 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24752 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24758 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24762 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24781 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24819 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24863 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24897 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24899 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24900 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24906 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24908 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24920 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24933 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24945 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24956 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24975 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24988 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25010 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25017 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25029 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25034 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25079 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25107 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25122 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25159 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25227 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25438 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25463 | 14 | — | 0380-user-definitions.js |
| noteNames | 25478 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25494 | 26 | — | 0380-user-definitions.js |
| renameDef | 25524 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25533 | 1 | — | 0380-user-definitions.js |
| openDefs | 25534 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25681 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25689 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25708 | 9 | — | 0390-exchange-rates.js |
| openRates | 25717 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25751 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25761 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25762 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25771 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25782 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25792 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25836 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25856 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25867 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25880 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25893 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25894 | 28 | — | 0400-history-search-selection.js |
| selKey | 25927 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25928 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25952 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25977 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25985 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26013 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26021 | 12 | — | 0400-history-search-selection.js |
| selMore | 26033 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26106 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26111 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26123 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26124 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26140 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26149 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26174 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26199 | 12 | — | 0410-memory-keys.js |
| showMemory | 26211 | 6 | — | 0410-memory-keys.js |
| memOp | 26223 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26240 | 3 | — | 0410-memory-keys.js |
| memAdd | 26243 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26293 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26310 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26320 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26326 | 5 | — | 0420-what-is-new.js |
| closeNews | 26333 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26334 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26379 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26402 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26403 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26406 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26417 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26419 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26448 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26458 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26463 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26472 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26522 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26524 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26540 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26549 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26558 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26576 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26598 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26616 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26625 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26642 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26645 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26651 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26660 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26670 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26681 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26704 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26725 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26726 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26740 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26746 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26752 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26767 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26871 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26878 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26906 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26912 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26921 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26928 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26937 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26942 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26947 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26948 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26949 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26958 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26963 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26974 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26981 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27005 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27008 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27025 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27056 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27063 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27066 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27069 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27073 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27084 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27103 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27318 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27336 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27338 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27346 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27349 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27358 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27365 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27372 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27400 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27401 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27405 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27417 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27431 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27493 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27526 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27615 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27628 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27661 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27724 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27726 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27762 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27769 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27771 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27772 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27774 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27774 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27775 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27777 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27779 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27780 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27783 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27787 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27787 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27789 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27790 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27791 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27793 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27795 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27808 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27814 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27817 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27818 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27822 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27883 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27893 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27903 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28006 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28081 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28131 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28204 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28244 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28249 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28255 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28313 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28320 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28322 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28342 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28343 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28344 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28346 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28349 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28350 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28396 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28411 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28415 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28421 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28427 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28473 | 1 | — | 0450-conversion.js |
| fuelFrom | 28474 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28477 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28496 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28498 | 5 | — | 0460-statistics-1.js |
| statNum | 28504 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28519 | 5 | — | 0460-statistics-1.js |
| statVal | 28528 | 4 | — | 0460-statistics-1.js |
| statPlain | 28540 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28551 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28563 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28575 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28588 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28595 | 4 | — | 0460-statistics-1.js |
| statMedian | 28605 | 1 | — | 0460-statistics-1.js |
| statSum | 28609 | 5 | — | 0460-statistics-1.js |
| statOne | 28615 | 17 | — | 0460-statistics-1.js |
| allSame | 28635 | 1 | — | 0460-statistics-1.js |
| statLine | 28638 | 17 | — | 0460-statistics-1.js |
| statR2 | 28657 | 10 | — | 0460-statistics-1.js |
| statModels | 28668 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28787 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28797 | 14 | — | 0460-statistics-1.js |
| slipKey | 28839 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28841 | 155 | — | 0460-statistics-1.js |
| importDecode | 29011 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29028 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29049 | 7 | — | 0460-statistics-1.js |
| importParse | 29057 | 33 | — | 0460-statistics-1.js |
| importFailText | 29090 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29101 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29116 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29191 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29215 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29221 | 2 | — | 0460-statistics-1.js |
| noteWord | 29224 | 1 | — | 0460-statistics-1.js |
| noteUses | 29226 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29240 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29903 | 9 | — | 0460-statistics-1.js |
| DISTS | 29913 | 7 | — | 0460-statistics-1.js |
| distCheck | 29922 | 7 | — | 0460-statistics-1.js |
| distPdf | 29930 | 14 | — | 0460-statistics-1.js |
| distMoments | 29965 | 7 | — | 0470-statistics-2.js |
| distRange | 29972 | 8 | — | 0470-statistics-2.js |
| distExpr | 29986 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30003 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30046 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30074 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30090 | 8 | — | 0470-statistics-2.js |
| tickNum | 30098 | 1 | — | 0470-statistics-2.js |
| binStep | 30102 | 10 | — | 0470-statistics-2.js |
| statPoly | 30113 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30134 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30136 | 1 | — | 0470-statistics-2.js |
| statsNow | 30142 | 1 | — | 0470-statistics-2.js |
| statsWith | 30149 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30161 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30184 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30198 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30935 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31300 | 1 | — | 0480-tools-1.js |
| toolMatches | 31301 | 6 | — | 0480-tools-1.js |
| toolTexts | 31312 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31325 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31334 | 4 | — | 0480-tools-1.js |
| toolMoment | 31343 | 1 | — | 0480-tools-1.js |
| toolCopy | 31344 | 1 | — | 0480-tools-1.js |
| toolKeep | 31345 | 1 | — | 0480-tools-1.js |
| toolMemo | 31347 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31348 | 1 | — | 0480-tools-1.js |
| itApi | 31349 | 8 | — | 0480-tools-1.js |
| loadCAD | 31358 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31364 | 4 | — | 0480-tools-1.js |
| cadApi | 31368 | 12 | — | 0480-tools-1.js |
| openCAD | 31380 | 4 | — | 0480-tools-1.js |
| pickCad | 31386 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31411 | 8 | — | 0480-tools-1.js |
| cadArrived | 31419 | 26 | — | 0480-tools-1.js |
| loadAR | 31446 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31449 | 4 | — | 0480-tools-1.js |
| arApi | 31455 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31462 | 3 | — | 0480-tools-1.js |
| loadTech | 31468 | 4 | — | 0480-tools-1.js |
| jsonOf | 31472 | 1 | — | 0480-tools-1.js |
| techApi | 31473 | 23 | — | 0480-tools-1.js |
| openTech | 31496 | 3 | — | 0480-tools-1.js |
| addToolLine | 31501 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31514 | 1 | — | 0480-tools-1.js |
| itKindOf | 31519 | 15 | — | 0480-tools-1.js |
| itWork | 31534 | 4 | — | 0480-tools-1.js |
| itPreview | 31539 | 8 | — | 0480-tools-1.js |
| itCommit | 31548 | 8 | — | 0480-tools-1.js |
| updateItBand | 31559 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31575 | 3 | — | 0480-tools-1.js |
| useTool | 31578 | 11 | — | 0480-tools-1.js |
| toolRow | 31589 | 5 | — | 0480-tools-1.js |
| openTools | 31594 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31637 | 2 | — | 0480-tools-1.js |
| PV | 31640 | 23 | — | 0480-tools-1.js |
| PHYS | 31665 | 144 | — | 0480-tools-1.js |
| sigDigits | 31810 | 8 | — | 0480-tools-1.js |
| sigRound | 31820 | 13 | — | 0480-tools-1.js |
| unitShow | 31834 | 1 | — | 0480-tools-1.js |
| supNum | 31835 | 1 | — | 0480-tools-1.js |
| unitDim | 31838 | 8 | — | 0480-tools-1.js |
| physValue | 31848 | 11 | — | 0480-tools-1.js |
| physParse | 31860 | 6 | — | 0480-tools-1.js |
| physSolve | 31867 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31907 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32106 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32107 | 1 | — | 0480-tools-1.js |
| prRng | 32110 | 5 | — | 0480-tools-1.js |
| prGcd | 32115 | 1 | — | 0480-tools-1.js |
| prQ | 32116 | 1 | — | 0480-tools-1.js |
| prQtext | 32117 | 1 | — | 0480-tools-1.js |
| prPoly | 32120 | 9 | — | 0480-tools-1.js |
| prMake | 32130 | 75 | — | 0480-tools-1.js |
| prSteps | 32206 | 1 | — | 0480-tools-1.js |
| prAsk | 32207 | 6 | — | 0480-tools-1.js |
| prAnswer | 32214 | 8 | — | 0480-tools-1.js |
| prParts | 32223 | 7 | — | 0480-tools-1.js |
| prJudge | 32231 | 23 | — | 0480-tools-1.js |
| prHint | 32255 | 11 | — | 0480-tools-1.js |
| prRedo | 32266 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32267 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32268 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32272 | 2 | — | 0480-tools-1.js |
| prIsIT | 32274 | 1 | — | 0480-tools-1.js |
| prSub | 32275 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32276 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32277 | 76 | — | 0480-tools-1.js |
| prAskIT | 32353 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32379 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32391 | 18 | — | 0480-tools-1.js |
| prHintIT | 32410 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32438 | 32 | — | 0480-tools-1.js |
| itGoName | 32586 | 6 | — | 0490-tools-2.js |
| itGo | 32592 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32597 | 23 | — | 0490-tools-2.js |
| openITIndex | 32620 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32634 | 13 | — | 0490-tools-2.js |
| prPrint | 32647 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32657 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32767 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32851 | 1 | — | 0490-tools-2.js |
| cardOf | 32860 | 1 | — | 0490-tools-2.js |
| levelName | 32861 | 1 | — | 0490-tools-2.js |
| openLearn | 32862 | 30 | — | 0490-tools-2.js |
| cardGraph | 32893 | 34 | — | 0490-tools-2.js |
| cardExample | 32930 | 18 | — | 0490-tools-2.js |
| cardSection | 32948 | 1 | — | 0490-tools-2.js |
| symLearned | 32965 | 1 | — | 0490-tools-2.js |
| symDictInto | 32966 | 26 | — | 0490-tools-2.js |
| symExample | 32994 | 5 | — | 0490-tools-2.js |
| symSlider | 33000 | 25 | — | 0490-tools-2.js |
| openSymCard | 33026 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33053 | 33 | — | 0490-tools-2.js |
| openCard | 33087 | 34 | — | 0490-tools-2.js |
| autoArgs | 33122 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33132 | 27 | — | 0490-tools-2.js |
| keyWhere | 33163 | 8 | — | 0490-tools-2.js |
| howShown | 33171 | 1 | — | 0490-tools-2.js |
| howGo | 33172 | 1 | — | 0490-tools-2.js |
| howRow | 33173 | 9 | — | 0490-tools-2.js |
| cardForLine | 33183 | 24 | — | 0490-tools-2.js |
| cardKeys | 33208 | 1 | — | 0490-tools-2.js |
| cardHow | 33213 | 7 | — | 0490-tools-2.js |
| lsE | 33221 | 1 | — | 0490-tools-2.js |
| lsS | 33222 | 1 | — | 0490-tools-2.js |
| lessonFill | 33233 | 10 | — | 0490-tools-2.js |
| prHow | 33244 | 1 | — | 0490-tools-2.js |
| unitSheet | 33247 | 10 | — | 0490-tools-2.js |
| newestLine | 33260 | 1 | — | 0490-tools-2.js |
| openToolId | 33261 | 1 | — | 0490-tools-2.js |
| open3dTry | 33262 | 7 | — | 0490-tools-2.js |
| needLine | 33269 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33270 | 36 | — | 0490-tools-2.js |
| openAppCard | 33306 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33325 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33330 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33338 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33350 | 8 | — | 0500-lists.js |
| openLists | 33358 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33368 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33427 | 2 | — | 0510-result-actions.js |
| copyActs | 33429 | 1 | — | 0510-result-actions.js |
| valueSheet | 33430 | 6 | — | 0510-result-actions.js |
| resultSheet | 33438 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33452 | 7 | — | 0510-result-actions.js |
| keepResult | 33464 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33631 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33833 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33869 | 10 | — | 0520-settings.js |
| fitBar | 33885 | 8 | — | 0520-settings.js |
| fitEntry | 33903 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33919 | 10 | — | 0520-settings.js |
| precisionSheet | 33930 | 14 | — | 0520-settings.js |
| cycle | 33944 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33970 | 5 | — | 0530-about.js |
| shareApp | 33976 | 6 | — | 0530-about.js |
| sendFeedback | 33984 | 9 | — | 0530-about.js |
| openAbout | 33993 | 51 | — | 0530-about.js |
| loadLicenses | 34045 | 10 | — | 0530-about.js |
| openLicenses | 34055 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34085 | 1 | — | 0540-pro.js |
| proPrompt | 34091 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34128 | 5 | — | 0540-pro.js |
| openTerms | 34136 | 1 | — | 0540-pro.js |
| cautionLine | 34142 | 4 | — | 0540-pro.js |
| joinSentences | 34147 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34152 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34164 | 1 | — | 0540-pro.js |
| PRO_LINE | 34166 | 24 | — | 0540-pro.js |
| PRO_INFO | 34191 | 32 | — | 0540-pro.js |
| proFeatures | 34227 | 7 | — | 0540-pro.js |
| proIco | 34257 | 6 | — | 0540-pro.js |
| freeFeatures | 34264 | 6 | — | 0540-pro.js |
| openPro | 34270 | 7 | — | 0540-pro.js |
| proStrip | 34281 | 18 | — | 0540-pro.js |
| fillPro | 34299 | 78 | — | 0540-pro.js |
| buyPro | 34377 | 4 | — | 0540-pro.js |
| restorePro | 34381 | 5 | — | 0540-pro.js |
| proChanged | 34387 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34403 | 30 | — | 0550-export.js |
| plainNumber | 34438 | 4 | — | 0550-export.js |
| clearHistImport | 34450 | 4 | histImport | 0550-export.js |
| importHistory | 34454 | 6 | histImport | 0550-export.js |
| csvContext | 34475 | 6 | — | 0550-export.js |
| readContext | 34481 | 13 | — | 0550-export.js |
| mapSnapshot | 34494 | 1 | — | 0550-export.js |
| fitFormOk | 34499 | 1 | — | 0550-export.js |
| histArith | 34505 | 28 | — | 0550-export.js |
| histValueOk | 34533 | 1 | — | 0550-export.js |
| histDec | 34541 | 1 | — | 0550-export.js |
| histKindCell | 34549 | 1 | — | 0550-export.js |
| histValueCell | 34556 | 1 | — | 0550-export.js |
| histSolFits | 34559 | 9 | — | 0550-export.js |
| histValueFits | 34571 | 21 | — | 0550-export.js |
| histToolFromFile | 34596 | 15 | — | 0550-export.js |
| histKeyExpr | 34612 | 1 | — | 0550-export.js |
| histFromComma | 34614 | 7 | — | 0550-export.js |
| histFromFile | 34625 | 6 | — | 0550-export.js |
| histExprFromFile | 34634 | 4 | — | 0550-export.js |
| histMinute | 34640 | 1 | — | 0550-export.js |
| histFileSame | 34653 | 23 | — | 0550-export.js |
| histAnswerKey | 34679 | 6 | — | 0550-export.js |
| histSameLine | 34688 | 2 | — | 0550-export.js |
| renumberRead | 34694 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34709 | 6 | — | 0550-export.js |
| parseHistoryFile | 34716 | 91 | — | 0550-export.js |
| histCsvKey | 34832 | 1 | — | 0550-export.js |
| readHistoryFile | 34841 | 85 | histPinned | 0550-export.js |
| historyFileText | 34930 | 1 | — | 0550-export.js |
| exportHistory | 34933 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34964 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34969 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34977 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34987 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34993 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35002 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35020 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35050 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35073 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35080 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35115 | 7 | — | 0570-back-pause.js |
| resetKeys | 35126 | 5 | — | 0570-back-pause.js |
| resetSheet | 35131 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35156 | 12 | — | 0570-back-pause.js |
| undoReady | 35170 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35174 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35176 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35179 | 7 | — | 0570-back-pause.js |
| resetAll | 35186 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35216 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35222 | 10 | — | 0570-back-pause.js |
| resetUndo | 35232 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35292 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35301 | 4 | — | 0570-back-pause.js |
| plainObj | 35305 | 1 | — | 0570-back-pause.js |
| keptInner | 35307 | 1 | — | 0570-back-pause.js |
| nameOk | 35309 | 1 | — | 0570-back-pause.js |
| textOk | 35310 | 1 | — | 0570-back-pause.js |
| defVarOk | 35311 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35312 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35315 | 2 | — | 0570-back-pause.js |
| backupValue | 35318 | 53 | — | 0570-back-pause.js |
| backupCheck | 35374 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35423 | 4 | — | 0570-back-pause.js |
| utf8Size | 35448 | 10 | — | 0570-back-pause.js |
| megabytes | 35458 | 1 | — | 0570-back-pause.js |
| groupedInt | 35459 | 1 | — | 0570-back-pause.js |
| backupOver | 35461 | 35 | — | 0570-back-pause.js |
| backupData | 35497 | 23 | — | 0570-back-pause.js |
| backupExport | 35520 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35557 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35571 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35589 | 13 | — | 0570-back-pause.js |
| backupArrived | 35603 | 7 | — | 0570-back-pause.js |
| backupSheet | 35611 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35641 | 12 | — | 0570-back-pause.js |
| backupApply | 35653 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35701 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35702 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35735 | 3 | — | 0580-boot.js |
| activeSkin | 35738 | 1 | — | 0580-boot.js |
| skinFace | 35740 | 6 | — | 0580-boot.js |
| openSettingAt | 35747 | 8 | — | 0580-boot.js |
| openThemes | 35756 | 5 | — | 0580-boot.js |
| closeSkinTip | 35766 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35767 | 21 | skinTip | 0580-boot.js |
| tellBars | 35791 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35801 | 7 | — | 0580-boot.js |
| addKeyHint | 35809 | 4 | — | 0580-boot.js |
| syncKeyHints | 35813 | 6 | — | 0580-boot.js |
| fitKeyHints | 35821 | 13 | — | 0580-boot.js |
| applyTheme | 35835 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35866 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35890 | 20 | — | 0580-boot.js |
| chooseLanguage | 35913 | 5 | — | 0580-boot.js |
| langAutoLabel | 35919 | 5 | — | 0580-boot.js |
| langAutoNote | 35924 | 1 | — | 0580-boot.js |
| setLanguage | 35925 | 25 | — | 0580-boot.js |
| boot | 35974 | 28 | — | 0580-boot.js |
| startupMark | 36007 | 8 | — | 0580-boot.js |
| startEngine | 36015 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
