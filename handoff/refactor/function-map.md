# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,617、ページの関数の一番上の関数 1,619、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22742 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30620 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29651 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24129 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5032 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22486 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25565 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27520 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13365 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34136 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16296 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24781 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21572 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32381 | 193 | tools | 0480-tools-1.js |
| openWhole | 8763 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18890 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31358 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20565 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19656 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16519 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21364 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29251 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11105 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32134 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17082 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25916 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16041 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4511 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15793 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14068 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11266 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1722 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2714 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27754 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1589 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10493 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1729 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2219 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2455 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26086 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7892 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2679 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26214 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29524 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1726 | 47 | 2 | keepLine, releaseKept |
| histSel | 1704 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1731 | 7 | 2 | liveCell, liveCellOff |
| page | 2013 | 7 | 2 | setPage, settingsChanged |
| sugData | 12186 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1706 | 5 | 2 | memAdd, memOp |
| backupTip | 36245 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1704 | 4 | 2 | closeNews, showNews |
| fromBand | 1732 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5001 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5001 | 3 | 2 | commit, commitWork |
| skinTip | 36310 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1704 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1731 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1802 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1730 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5001 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11643 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12186 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34957 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 34 | 1 | applyNumFmt |
| engineReady | 3288 | 11 | 1 | startEngine |
| ansNos | 1606 | 9 | 1 | setAnsNos |
| PRO | 1155 | 6 | 1 | proChanged |
| keysFolded | 2263 | 6 | 1 | foldKeys |
| dualKeys | 2219 | 5 | 1 | applyDualKeys |
| histTouching | 1745 | 4 | 1 | histTouchEnd |
| rpnKeys | 2172 | 4 | 1 | buildKeypad |
| digitsSeen | 26958 | 4 | 1 | digitsMark |
| histReveal | 1735 | 3 | 1 | revealHistLine |
| pinch | 1862 | 3 | 1 | bindPinch |
| engineName | 34470 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1730 | 2 | 1 | showPreview |
| progEl | 2391 | 2 | 1 | progBand |
| previewTimer | 3288 | 2 | 1 | exprChanged |
| busyTimer | 5001 | 2 | 1 | commitWork |
| flashTimer | 5314 | 2 | 1 | flashRecorded |
| heldTimer | 379 | 1 | 1 | heldNote |
| fitScales | 776 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 333 | 1 | — | 0020-helpers.js |
| trf | 336 | 1 | — | 0020-helpers.js |
| debounce | 341 | 1 | — | 0020-helpers.js |
| vibrate | 342 | 1 | — | 0020-helpers.js |
| own | 346 | 1 | — | 0020-helpers.js |
| toast | 351 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 380 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 385 | 4 | — | 0020-helpers.js |
| copyText | 391 | 4 | — | 0020-helpers.js |
| openUrl | 395 | 4 | — | 0020-helpers.js |
| manualLang | 409 | 1 | — | 0020-helpers.js |
| manualUrl | 410 | 1 | — | 0020-helpers.js |
| manualPdf | 411 | 1 | — | 0020-helpers.js |
| loadManual | 412 | 11 | — | 0020-helpers.js |
| openManualWeb | 424 | 4 | — | 0020-helpers.js |
| openManual | 429 | 13 | — | 0020-helpers.js |
| renderManual | 442 | 32 | — | 0020-helpers.js |
| manualGo | 474 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 574 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 754 | 1 | — | 0040-settings.js |
| clampText | 755 | 1 | — | 0040-settings.js |
| textFactor | 756 | 1 | — | 0040-settings.js |
| textScale | 757 | 1 | — | 0040-settings.js |
| histScale | 758 | 1 | — | 0040-settings.js |
| wrapMode | 766 | 1 | — | 0040-settings.js |
| wrapChars | 767 | 1 | — | 0040-settings.js |
| applyWrap | 768 | 5 | — | 0040-settings.js |
| applyTextSize | 777 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 793 | 5 | refitT | 0040-settings.js |
| setTextFactor | 800 | 8 | — | 0040-settings.js |
| saveSettings | 858 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 878 | 4 | — | 0050-number-format.js |
| localeFormat | 885 | 11 | — | 0050-number-format.js |
| groupLike | 903 | 14 | — | 0050-number-format.js |
| applyNumFmt | 918 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 950 | 14 | — | 0050-number-format.js |
| isDigit | 964 | 1 | — | 0050-number-format.js |
| ungroupDots | 970 | 5 | — | 0050-number-format.js |
| toInternal | 975 | 10 | — | 0050-number-format.js |
| basedPoint | 986 | 1 | — | 0050-number-format.js |
| toDisplay | 989 | 1 | — | 0050-number-format.js |
| answerDisplay | 991 | 1 | — | 0050-number-format.js |
| withSigns | 992 | 9 | — | 0050-number-format.js |
| mathSource | 1018 | 13 | — | 0050-number-format.js |
| commaMath | 1032 | 17 | — | 0050-number-format.js |
| decSign | 1050 | 1 | — | 0050-number-format.js |
| digitSpaces | 1062 | 23 | — | 0050-number-format.js |
| groupedRun | 1088 | 11 | — | 0050-number-format.js |
| barsProblem | 1102 | 5 | — | 0050-number-format.js |
| formatProblem | 1108 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1156 | 8 | — | 0060-pro.js |
| proOffered | 1164 | 1 | — | 0060-pro.js |
| hasPro | 1165 | 1 | — | 0060-pro.js |
| proGate | 1236 | 6 | — | 0060-pro.js |
| maxPrecision | 1242 | 1 | — | 0060-pro.js |
| try3dLeft | 1252 | 4 | — | 0060-pro.js |
| can3d | 1256 | 1 | — | 0060-pro.js |
| may3d | 1258 | 1 | — | 0060-pro.js |
| open3dOk | 1260 | 6 | — | 0060-pro.js |
| startTry3d | 1266 | 6 | — | 0060-pro.js |
| endTry3d | 1273 | 7 | — | 0060-pro.js |
| showTry3d | 1280 | 1 | — | 0060-pro.js |
| trycadLeft | 1285 | 1 | — | 0060-pro.js |
| trycadMark | 1289 | 1 | — | 0060-pro.js |
| trycadWasOn | 1290 | 1 | — | 0060-pro.js |
| cadOk | 1291 | 12 | — | 0060-pro.js |
| endTrycad | 1303 | 6 | — | 0060-pro.js |
| left3d | 1311 | 6 | — | 0060-pro.js |
| reviewApi | 1341 | 4 | — | 0060-pro.js |
| reviewRec | 1345 | 1 | — | 0060-pro.js |
| installTime | 1353 | 6 | — | 0060-pro.js |
| reviewWhy | 1360 | 22 | — | 0060-pro.js |
| reviewMoment | 1383 | 6 | — | 0060-pro.js |
| askReview | 1389 | 6 | — | 0060-pro.js |
| reviewNote | 1395 | 1 | — | 0060-pro.js |
| noteUse | 1401 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1406 | 9 | — | 0060-pro.js |
| reviewDone | 1416 | 7 | — | 0060-pro.js |
| decimalsOnly | 1430 | 1 | — | 0060-pro.js |
| optsFor | 1431 | 4 | — | 0060-pro.js |
| addNotes | 1438 | 4 | — | 0060-pro.js |
| exactBeside | 1445 | 4 | — | 0060-pro.js |
| plainerForms | 1449 | 17 | — | 0060-pro.js |
| engineOpts | 1466 | 7 | — | 0060-pro.js |
| timeLimit | 1496 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1514 | 14 | — | 0070-history.js |
| histLineCheck | 1554 | 16 | — | 0070-history.js |
| validAnsNo | 1570 | 1 | — | 0070-history.js |
| histNoOf | 1588 | 1 | — | 0070-history.js |
| numberLines | 1591 | 6 | histNo | 0070-history.js |
| ansSkip | 1605 | 1 | — | 0070-history.js |
| setAnsNos | 1614 | 4 | ansNos | 0070-history.js |
| ansOf | 1620 | 13 | — | 0070-history.js |
| ansFollowHistory | 1635 | 12 | — | 0070-history.js |
| ansNowIndex | 1648 | 6 | — | 0070-history.js |
| ansNowAt | 1655 | 6 | — | 0070-history.js |
| toAsk | 1676 | 1 | — | 0070-history.js |
| askUses | 1677 | 16 | — | 0070-history.js |
| saveHistoryNow | 1694 | 1 | — | 0070-history.js |
| trimHistory | 1697 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1756 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1762 | 1 | — | 0080-elements-1.js |
| histUser | 1763 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1764 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1790 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1805 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1816 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1838 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1844 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1863 | 1 | — | 0080-elements-1.js |
| pinchApply | 1866 | 9 | — | 0080-elements-1.js |
| freezeLong | 1879 | 9 | — | 0080-elements-1.js |
| thawLong | 1888 | 1 | — | 0080-elements-1.js |
| bindPinch | 1889 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1999 | 1 | — | 0080-elements-1.js |
| makeKey | 2038 | 44 | — | 0080-elements-1.js |
| bindPress | 2085 | 26 | — | 0080-elements-1.js |
| openVarPop | 2114 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2128 | 1 | — | 0080-elements-1.js |
| symPage | 2132 | 23 | — | 0080-elements-1.js |
| symFields | 2156 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2173 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2221 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2244 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2245 | 12 | — | 0080-elements-1.js |
| foldKeys | 2264 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2280 | 35 | — | 0080-elements-1.js |
| setPage | 2315 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2328 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2341 | 9 | — | 0080-elements-1.js |
| progOn | 2361 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2362 | 4 | — | 0080-elements-1.js |
| progType | 2367 | 7 | — | 0080-elements-1.js |
| progInt | 2375 | 5 | — | 0080-elements-1.js |
| progParts | 2380 | 11 | — | 0080-elements-1.js |
| progBand | 2392 | 10 | progEl | 0080-elements-1.js |
| progSave | 2402 | 1 | — | 0080-elements-1.js |
| rpnClean | 2418 | 10 | — | 0080-elements-1.js |
| rpnItem | 2429 | 8 | — | 0080-elements-1.js |
| rpnLine | 2438 | 1 | — | 0080-elements-1.js |
| rpnFill | 2440 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2447 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2454 | 1 | — | 0080-elements-1.js |
| rpnSave | 2456 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2457 | 1 | — | 0080-elements-1.js |
| rpnKey | 2461 | 7 | — | 0080-elements-1.js |
| rpnArg | 2471 | 14 | — | 0080-elements-1.js |
| rpnWork | 2488 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2498 | 1 | — | 0080-elements-1.js |
| rpnTake | 2499 | 15 | — | 0080-elements-1.js |
| rpnOp | 2514 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2539 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2550 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2561 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2567 | 7 | — | 0080-elements-1.js |
| rpnShown | 2578 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2591 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2622 | 6 | — | 0080-elements-1.js |
| progRefresh | 2629 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2634 | 37 | — | 0080-elements-1.js |
| offerUndo | 2680 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2685 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2703 | 8 | — | 0080-elements-1.js |
| tgt | 2715 | 1 | — | 0080-elements-1.js |
| targetChanged | 2716 | 1 | — | 0080-elements-1.js |
| boxSelected | 2718 | 1 | — | 0080-elements-1.js |
| insert | 2719 | 32 | — | 0080-elements-1.js |
| naturalKey | 2756 | 17 | — | 0080-elements-1.js |
| naturalMove | 2775 | 11 | — | 0080-elements-1.js |
| mlOn | 2793 | 1 | — | 0080-elements-1.js |
| mlSetup | 2804 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2833 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2835 | 1 | — | 0080-elements-1.js |
| mlFromField | 2838 | 12 | — | 0080-elements-1.js |
| mlChanged | 2851 | 12 | — | 0080-elements-1.js |
| mlWords | 2864 | 5 | — | 0080-elements-1.js |
| mlTeX | 2874 | 15 | — | 0080-elements-1.js |
| mlInsert | 2890 | 11 | — | 0080-elements-1.js |
| mlAction | 2902 | 9 | — | 0080-elements-1.js |
| action | 2911 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3001 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3119 | 14 | — | 0080-elements-1.js |
| autosize | 3133 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3155 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3162 | 15 | — | 0080-elements-1.js |
| revealX | 3177 | 15 | — | 0080-elements-1.js |
| focusExpr | 3192 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3210 | 20 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3243 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3261 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3272 | 6 | — | 0090-elements-2.js |
| normalizeField | 3278 | 7 | — | 0090-elements-2.js |
| noteField | 3295 | 9 | — | 0090-elements-2.js |
| stepField | 3304 | 13 | — | 0090-elements-2.js |
| syncTyping | 3319 | 1 | — | 0090-elements-2.js |
| exprChanged | 3320 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3341 | 1 | — | 0090-elements-2.js |
| asRead | 3342 | 1 | — | 0090-elements-2.js |
| treeProblem | 3344 | 16 | — | 0090-elements-2.js |
| isOpen | 3361 | 1 | — | 0090-elements-2.js |
| updateMathView | 3365 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3395 | 8 | — | 0090-elements-2.js |
| mathMarks | 3406 | 9 | — | 0090-elements-2.js |
| naturalSource | 3418 | 8 | — | 0090-elements-2.js |
| revealAt | 3426 | 10 | — | 0090-elements-2.js |
| revealIn | 3437 | 5 | — | 0090-elements-2.js |
| inputNotes | 3474 | 74 | — | 0090-elements-2.js |
| withNotes | 3550 | 10 | — | 0090-elements-2.js |
| previewFor | 3562 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3587 | 9 | — | 0090-elements-2.js |
| previewRefs | 3599 | 9 | — | 0090-elements-2.js |
| runPreview | 3608 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3645 | 16 | — | 0090-elements-2.js |
| shownText | 3662 | 6 | — | 0090-elements-2.js |
| displayResult | 3668 | 6 | — | 0090-elements-2.js |
| copyResultText | 3676 | 5 | — | 0090-elements-2.js |
| latexOf | 3684 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3718 | 20 | — | 0090-elements-2.js |
| ungroupText | 3740 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3746 | 4 | — | 0090-elements-2.js |
| resultText | 3750 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3761 | 40 | — | 0090-elements-2.js |
| supText | 3814 | 1 | — | 0090-elements-2.js |
| topApprox | 3816 | 13 | — | 0090-elements-2.js |
| resultLines | 3830 | 7 | — | 0090-elements-2.js |
| hasUnits | 3838 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3844 | 7 | — | 0090-elements-2.js |
| numberNodes | 3854 | 41 | — | 0090-elements-2.js |
| plainInto | 3896 | 14 | — | 0090-elements-2.js |
| groupText | 3916 | 14 | — | 0090-elements-2.js |
| mathWords | 3934 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3998 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4029 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4066 | 7 | — | 0090-elements-2.js |
| showResult | 4073 | 20 | — | 0090-elements-2.js |
| showReply | 4093 | 1 | — | 0090-elements-2.js |
| fitLines | 4096 | 33 | — | 0090-elements-2.js |
| isMathWord | 4132 | 1 | — | 0090-elements-2.js |
| mathResult | 4135 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4275 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4276 | 6 | — | 0090-elements-2.js |
| localMessage | 4282 | 13 | — | 0090-elements-2.js |
| sayable | 4303 | 1 | — | 0090-elements-2.js |
| POLE | 4304 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4305 | 1 | — | 0090-elements-2.js |
| typedCall | 4307 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4311 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4322 | 1 | — | 0100-giac-1.js |
| casKind | 4326 | 4 | — | 0100-giac-1.js |
| lateReply | 4330 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4332 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4343 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4344 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4354 | 7 | — | 0100-giac-1.js |
| casHint | 4362 | 13 | — | 0100-giac-1.js |
| casLoad | 4378 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4382 | 9 | — | 0100-giac-1.js |
| casFailText | 4393 | 1 | — | 0100-giac-1.js |
| casPlain | 4400 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4401 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4406 | 6 | — | 0100-giac-1.js |
| casChecks | 4415 | 1 | — | 0100-giac-1.js |
| casSame | 4416 | 1 | — | 0100-giac-1.js |
| casClose | 4416 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4417 | 1 | — | 0100-giac-1.js |
| casCheck | 4417 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4424 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4454 | 21 | — | 0100-giac-1.js |
| casAngled | 4480 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4486 | 12 | — | 0100-giac-1.js |
| casSigned | 4501 | 9 | — | 0100-giac-1.js |
| casTry | 4511 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4657 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4680 | 64 | — | 0100-giac-1.js |
| whyNone | 4745 | 6 | — | 0100-giac-1.js |
| topArgs | 4752 | 10 | — | 0100-giac-1.js |
| orderNote | 4764 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4767 | 1 | — | 0100-giac-1.js |
| engineForm | 4768 | 1 | — | 0100-giac-1.js |
| exactAgain | 4779 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4790 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4828 | 15 | — | 0100-giac-1.js |
| quantityName | 4843 | 1 | — | 0100-giac-1.js |
| dimText | 4845 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4857 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4862 | 25 | — | 0100-giac-1.js |
| showPreview | 4895 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4907 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4908 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4909 | 36 | — | 0100-giac-1.js |
| inchHint | 4948 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4959 | 1 | — | 0100-giac-1.js |
| symbolNote | 4962 | 20 | — | 0100-giac-1.js |
| inchNote | 4982 | 11 | — | 0100-giac-1.js |
| cutMessage | 4994 | 6 | — | 0100-giac-1.js |
| commit | 5013 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5029 | 3 | — | 0100-giac-1.js |
| commitWork | 5032 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5308 | 1 | — | 0100-giac-1.js |
| keptStale | 5309 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5311 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5315 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5322 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5368 | 19 | — | 0100-giac-1.js |
| releaseKept | 5389 | 31 | kept | 0100-giac-1.js |
| keptCut | 5426 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5477 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5501 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5511 | 16 | — | 0100-giac-1.js |
| definitionMade | 5527 | 24 | — | 0100-giac-1.js |
| setInput | 5551 | 11 | — | 0100-giac-1.js |
| hasAns | 5568 | 1 | — | 0110-giac-2.js |
| ansResolved | 5569 | 14 | — | 0110-giac-2.js |
| ansAgain | 5588 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5612 | 7 | — | 0110-giac-2.js |
| announce | 5644 | 7 | — | 0110-giac-2.js |
| formBoxes | 5677 | 1 | — | 0110-giac-2.js |
| cfRow | 5679 | 1 | — | 0110-giac-2.js |
| cfCol | 5680 | 1 | — | 0110-giac-2.js |
| cfOp | 5681 | 1 | — | 0110-giac-2.js |
| cfBig | 5682 | 1 | — | 0110-giac-2.js |
| cfT | 5683 | 1 | — | 0110-giac-2.js |
| cfLbl | 5684 | 1 | — | 0110-giac-2.js |
| textWidth | 5784 | 1 | — | 0110-giac-2.js |
| cfTeX | 5786 | 1 | — | 0110-giac-2.js |
| renderTeX | 5787 | 4 | — | 0110-giac-2.js |
| scanBox | 5795 | 11 | — | 0110-giac-2.js |
| boxText | 5807 | 5 | — | 0110-giac-2.js |
| isName | 5812 | 1 | — | 0110-giac-2.js |
| asUnknown | 5815 | 5 | — | 0110-giac-2.js |
| formUnknown | 5823 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5825 | 9 | — | 0110-giac-2.js |
| formVar | 5835 | 5 | — | 0110-giac-2.js |
| formValue | 5840 | 10 | — | 0110-giac-2.js |
| eqNames | 5851 | 4 | — | 0110-giac-2.js |
| countEq | 5855 | 1 | — | 0110-giac-2.js |
| formProblems | 5857 | 36 | — | 0110-giac-2.js |
| formMissing | 5894 | 9 | — | 0110-giac-2.js |
| openForm | 5904 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6027 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6089 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6113 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6163 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6167 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6202 | 7 | — | 0110-giac-2.js |
| showCellPos | 6209 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6214 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6242 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6252 | 1 | — | 0110-giac-2.js |
| buildEquations | 6253 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6287 | 2 | — | 0110-giac-2.js |
| removeEquation | 6289 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6300 | 6 | — | 0110-giac-2.js |
| eqSide | 6307 | 5 | — | 0110-giac-2.js |
| solveExpr | 6312 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6326 | 4 | — | 0110-giac-2.js |
| closeForm | 6330 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6342 | 4 | — | 0110-giac-2.js |
| focusBox | 6349 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6358 | 11 | — | 0110-giac-2.js |
| formEnter | 6372 | 17 | — | 0110-giac-2.js |
| formChanged | 6389 | 68 | — | 0110-giac-2.js |
| revealResult | 6461 | 14 | — | 0110-giac-2.js |
| formInsert | 6476 | 17 | — | 0110-giac-2.js |
| formCalculate | 6493 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6526 | 8 | — | 0110-giac-2.js |
| formRestore | 6534 | 8 | — | 0110-giac-2.js |
| formRemember | 6543 | 19 | — | 0110-giac-2.js |
| keepDraft | 6565 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6570 | 5 | — | 0110-giac-2.js |
| formStep | 6576 | 14 | — | 0110-giac-2.js |
| formClear | 6590 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6601 | 23 | — | 0110-giac-2.js |
| matrixCells | 6625 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6635 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6648 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6665 | 11 | — | 0110-giac-2.js |
| pasteValue | 6678 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6686 | 10 | — | 0110-giac-2.js |
| pastedValues | 6697 | 12 | — | 0110-giac-2.js |
| pasteText | 6711 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6717 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6784 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6793 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6822 | 27 | — | 0110-giac-2.js |
| parseBlock | 6849 | 17 | — | 0110-giac-2.js |
| formPaste | 6866 | 42 | — | 0110-giac-2.js |
| splitTop | 6910 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6921 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6964 | 9 | — | 0110-giac-2.js |
| hasX | 6979 | 1 | — | 0110-giac-2.js |
| r6 | 6980 | 1 | — | 0110-giac-2.js |
| eqVars | 6981 | 4 | — | 0110-giac-2.js |
| formGraphable | 6985 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7005 | 12 | — | 0110-giac-2.js |
| around | 7017 | 1 | — | 0110-giac-2.js |
| pairText | 7018 | 1 | — | 0110-giac-2.js |
| formGraph | 7019 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7103 | 11 | — | 0120-giac-3.js |
| plotSystem | 7115 | 15 | — | 0120-giac-3.js |
| matrixRows | 7141 | 15 | — | 0120-giac-3.js |
| graphRoute | 7156 | 39 | — | 0120-giac-3.js |
| graphOf | 7195 | 23 | — | 0120-giac-3.js |
| graphLabel | 7219 | 2 | — | 0120-giac-3.js |
| plottable | 7226 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7235 | 1 | — | 0120-giac-3.js |
| beforeClose | 7237 | 4 | — | 0120-giac-3.js |
| selectBox | 7243 | 17 | — | 0120-giac-3.js |
| firstPart | 7262 | 1 | — | 0120-giac-3.js |
| referenceParts | 7276 | 1 | — | 0120-giac-3.js |
| referenceText | 7277 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7278 | 1 | — | 0120-giac-3.js |
| lineRefs | 7280 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7281 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7308 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7310 | 20 | — | 0120-giac-3.js |
| putAns | 7333 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7344 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7346 | 1 | — | 0120-giac-3.js |
| rowValue | 7377 | 8 | — | 0120-giac-3.js |
| insertText | 7388 | 1 | — | 0120-giac-3.js |
| wrapValue | 7389 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7392 | 7 | — | 0120-giac-3.js |
| roundHowText | 7400 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7406 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7412 | 1 | — | 0120-giac-3.js |
| sureZeros | 7417 | 5 | — | 0120-giac-3.js |
| farFrom | 7423 | 8 | — | 0120-giac-3.js |
| halfUlp | 7432 | 1 | — | 0120-giac-3.js |
| keptValue | 7440 | 7 | — | 0120-giac-3.js |
| applyUnc | 7449 | 1 | — | 0120-giac-3.js |
| settlePM | 7454 | 1 | — | 0120-giac-3.js |
| settleUnc | 7459 | 22 | — | 0120-giac-3.js |
| pmRight | 7498 | 1 | — | 0120-giac-3.js |
| lossKind | 7499 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7514 | 1 | — | 0120-giac-3.js |
| lossFound | 7517 | 18 | — | 0120-giac-3.js |
| settleLoss | 7537 | 34 | — | 0120-giac-3.js |
| lossPreview | 7573 | 6 | — | 0120-giac-3.js |
| decParts | 7581 | 1 | — | 0120-giac-3.js |
| sigDigits | 7583 | 1 | — | 0120-giac-3.js |
| roundSig | 7585 | 1 | — | 0120-giac-3.js |
| decAgree | 7587 | 1 | — | 0120-giac-3.js |
| curPrecision | 7589 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7593 | 1 | — | 0120-giac-3.js |
| ansBack | 7609 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7627 | 1 | — | 0120-giac-3.js |
| bigGet | 7633 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7636 | 1 | — | 0120-giac-3.js |
| bigTried | 7637 | 1 | — | 0120-giac-3.js |
| hpGet | 7638 | 1 | — | 0120-giac-3.js |
| selUnc | 7642 | 5 | — | 0120-giac-3.js |
| lineUsable | 7648 | 1 | — | 0120-giac-3.js |
| refApprox | 7650 | 6 | — | 0120-giac-3.js |
| refineRefs | 7660 | 36 | — | 0120-giac-3.js |
| askExact | 7702 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7710 | 10 | — | 0120-giac-3.js |
| knowSure | 7722 | 26 | — | 0120-giac-3.js |
| sureRefs | 7749 | 1 | — | 0120-giac-3.js |
| lineAgain | 7755 | 1 | — | 0120-giac-3.js |
| ungrouped | 7756 | 1 | — | 0120-giac-3.js |
| bigExact | 7757 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7798 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7810 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7816 | 4 | — | 0120-giac-3.js |
| insertResult | 7821 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7859 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7868 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7870 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7876 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7877 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7885 | 1 | — | 0120-giac-3.js |
| renderHistory | 7893 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7932 | 4 | — | 0120-giac-3.js |
| drawOlder | 7936 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7951 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7955 | 12 | — | 0120-giac-3.js |
| historyItem | 7968 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8031 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8057 | 16 | — | 0120-giac-3.js |
| oneItems | 8079 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8080 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8081 | 11 | — | 0120-giac-3.js |
| oneLines | 8092 | 14 | — | 0120-giac-3.js |
| edgeFade | 8108 | 6 | — | 0120-giac-3.js |
| fadeSel | 8118 | 1 | — | 0120-giac-3.js |
| fadesIn | 8119 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8132 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8141 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8167 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8218 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8219 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8227 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8261 | 93 | — | 0120-giac-3.js |
| functionOfX | 8357 | 8 | — | 0120-giac-3.js |
| outerParens | 8366 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8385 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8444 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8454 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8464 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8477 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8481 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8493 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8495 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8508 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8511 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8531 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8537 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8538 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8545 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8575 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8576 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8580 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8598 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8716 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8763 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8949 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9011 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9043 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9064 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10178 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10192 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10195 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10202 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10219 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10223 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10224 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10236 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10246 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10308 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10348 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10477 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10519 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10526 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10527 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10539 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10540 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10541 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10542 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10548 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10574 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10582 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10648 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10690 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10699 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10708 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10717 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10727 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10741 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10757 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10762 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10774 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10775 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10777 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10780 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10786 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10799 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10800 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10802 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10809 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10827 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10838 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10843 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10857 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10872 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10886 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10887 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10936 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10938 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10981 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10999 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11007 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11028 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11029 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11041 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11057 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11091 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11105 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11258 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11267 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11285 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11294 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11315 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11321 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11342 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11348 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11358 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11373 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11405 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11410 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11449 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11478 | 17 | — | 0150-a-line-of-the.js |
| panel | 11497 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11542 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11615 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11623 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11644 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11649 | 14 | — | 0160-examples.js |
| runStarter | 11663 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11673 | 1 | — | 0160-examples.js |
| useExample | 11815 | 5 | — | 0160-examples.js |
| openExamples | 11820 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11854 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11889 | 7 | — | 0170-catalogs.js |
| catName | 11933 | 1 | — | 0170-catalogs.js |
| openCatalog | 12052 | 73 | — | 0170-catalogs.js |
| catalogRow | 12125 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12159 | 11 | — | 0170-catalogs.js |
| useItem | 12170 | 5 | — | 0170-catalogs.js |
| unitText | 12212 | 5 | — | 0170-catalogs.js |
| loadSugData | 12217 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12224 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12252 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12268 | 15 | — | 0170-catalogs.js |
| unitsIn | 12285 | 14 | — | 0170-catalogs.js |
| unitNote | 12299 | 1 | — | 0170-catalogs.js |
| conversionChips | 12334 | 13 | — | 0170-catalogs.js |
| nameChips | 12349 | 40 | — | 0170-catalogs.js |
| unitCategory | 12390 | 4 | — | 0170-catalogs.js |
| showSuggest | 12394 | 11 | — | 0170-catalogs.js |
| applySuggest | 12406 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12427 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12469 | 62 | — | 0170-catalogs.js |
| argContext | 12536 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12554 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12590 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12618 | 1 | — | 0180-plot.js |
| topParts | 12620 | 12 | — | 0180-plot.js |
| topEquals | 12633 | 9 | — | 0180-plot.js |
| polarText | 12643 | 1 | — | 0180-plot.js |
| lineItems | 12645 | 28 | — | 0180-plot.js |
| equal2dKey | 12677 | 1 | — | 0180-plot.js |
| equal2dFor | 12678 | 9 | — | 0180-plot.js |
| plotItems | 12687 | 7 | — | 0180-plot.js |
| itemDefines | 12697 | 1 | — | 0180-plot.js |
| boxKind | 12712 | 1 | — | 0180-plot.js |
| tRange | 12714 | 1 | — | 0180-plot.js |
| sampleCurve | 12716 | 27 | — | 0180-plot.js |
| marchCells | 12745 | 48 | — | 0180-plot.js |
| gridAxis | 12793 | 1 | — | 0180-plot.js |
| computeImplicit | 12795 | 50 | — | 0180-plot.js |
| implicitWindow | 12846 | 8 | — | 0180-plot.js |
| shownExpr | 12857 | 1 | — | 0180-plot.js |
| setItems | 12858 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12898 | 1 | — | 0190-sliders.js |
| sliderLetters | 12900 | 10 | — | 0190-sliders.js |
| withSliders | 12911 | 8 | — | 0190-sliders.js |
| sliderOf | 12922 | 9 | — | 0190-sliders.js |
| sliderSet | 12931 | 5 | — | 0190-sliders.js |
| sliderValues | 12936 | 5 | — | 0190-sliders.js |
| sliderShown | 12941 | 1 | — | 0190-sliders.js |
| sliderBox | 12944 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13072 | 22 | — | 0190-sliders.js |
| sliderGif | 13096 | 39 | — | 0190-sliders.js |
| frameWithBand | 13136 | 12 | — | 0190-sliders.js |
| closedCurve | 13150 | 6 | — | 0190-sliders.js |
| selfCrossings | 13162 | 35 | — | 0190-sliders.js |
| crossesItself | 13197 | 38 | — | 0190-sliders.js |
| overlapShare | 13238 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13274 | 1 | — | 0190-sliders.js |
| curveValue | 13275 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13291 | 23 | — | 0190-sliders.js |
| computeCurves | 13314 | 12 | — | 0190-sliders.js |
| curvesBox | 13327 | 8 | — | 0190-sliders.js |
| drawCurves | 13335 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13355 | 10 | — | 0190-sliders.js |
| openPlot | 13365 | 207 | — | 0190-sliders.js |
| openPlotWith | 13580 | 30 | — | 0190-sliders.js |
| askEngine | 13615 | 4 | — | 0190-sliders.js |
| askNumber | 13624 | 4 | — | 0190-sliders.js |
| askText | 13630 | 1 | — | 0190-sliders.js |
| withoutC | 13634 | 8 | — | 0190-sliders.js |
| applyPending | 13643 | 45 | — | 0190-sliders.js |
| compute | 13688 | 98 | — | 0190-sliders.js |
| autoView | 13786 | 50 | — | 0190-sliders.js |
| ctlRoom | 13837 | 4 | — | 0190-sliders.js |
| withoutRoom | 13842 | 5 | — | 0190-sliders.js |
| gifRoom | 13848 | 5 | — | 0190-sliders.js |
| niceStep | 13853 | 6 | — | 0190-sliders.js |
| engineNum | 13861 | 3 | — | 0190-sliders.js |
| fmt | 13865 | 7 | — | 0190-sliders.js |
| gridValues | 13874 | 8 | — | 0190-sliders.js |
| viewOk | 13883 | 4 | — | 0190-sliders.js |
| draw | 13887 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13998 | 27 | — | 0190-sliders.js |
| shortValue | 14027 | 10 | — | 0190-sliders.js |
| zoom | 14037 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14068 | 134 | — | 0190-sliders.js |
| showPoint | 14202 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14228 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14276 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14277 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14282 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14298 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14302 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14303 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14318 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14347 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14357 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14378 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14430 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14434 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14437 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14441 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14452 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14463 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14473 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14499 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14515 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14536 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14543 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14550 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14569 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14587 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14589 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14602 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14629 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14631 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14636 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14649 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14657 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14659 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14679 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14702 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14708 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14715 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14734 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14765 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14777 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14790 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14792 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14797 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14803 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14804 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14806 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14807 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14814 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14825 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14853 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14921 | 62 | — | 0230-area.js |
| syncAreaBox | 14984 | 8 | — | 0230-area.js |
| setAreaOpen | 14994 | 11 | — | 0230-area.js |
| revToggled | 15007 | 11 | — | 0230-area.js |
| revFailed | 15026 | 6 | — | 0230-area.js |
| revLit | 15032 | 1 | — | 0230-area.js |
| revTo3d | 15033 | 25 | — | 0230-area.js |
| revHint | 15060 | 13 | — | 0230-area.js |
| revReady | 15075 | 7 | — | 0230-area.js |
| buildShapes | 15086 | 27 | — | 0230-area.js |
| buildShapes2d | 15113 | 1 | — | 0230-area.js |
| drawShape2d | 15116 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15128 | 23 | — | 0230-area.js |
| areaG | 15151 | 1 | — | 0230-area.js |
| areaTyped | 15155 | 1 | — | 0230-area.js |
| areaPairChanged | 15156 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15228 | 16 | — | 0230-area.js |
| findCrossings | 15248 | 35 | — | 0230-area.js |
| crossingsOver | 15286 | 12 | — | 0230-area.js |
| niceNumber | 15300 | 14 | — | 0230-area.js |
| short | 15314 | 1 | — | 0230-area.js |
| numberPart | 15316 | 4 | — | 0230-area.js |
| splitRoots | 15321 | 8 | — | 0230-area.js |
| computeArea | 15332 | 11 | — | 0230-area.js |
| areaNotDrawn | 15344 | 10 | — | 0230-area.js |
| areaKey | 15355 | 4 | — | 0230-area.js |
| showAreaMode | 15359 | 7 | — | 0230-area.js |
| setAreaMode | 15366 | 11 | — | 0230-area.js |
| revealArea | 15378 | 9 | — | 0230-area.js |
| computeAreaOnly | 15388 | 75 | — | 0230-area.js |
| seriesY | 15465 | 11 | — | 0230-area.js |
| drawArea | 15476 | 88 | — | 0230-area.js |
| fmtK | 15565 | 5 | — | 0230-area.js |
| revState | 15571 | 4 | — | 0230-area.js |
| revUndoable | 15575 | 12 | — | 0230-area.js |
| revRestore | 15587 | 7 | — | 0230-area.js |
| revOpen | 15595 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15614 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15615 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15617 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15622 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15634 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15637 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15652 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15686 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15693 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15701 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15722 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15732 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15736 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15791 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15793 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15931 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15958 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16041 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16185 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16217 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16230 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16246 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16247 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16249 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16261 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16274 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16281 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16285 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16296 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16502 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16519 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16684 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16702 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16705 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16729 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16749 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16756 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16781 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16794 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16860 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16973 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17008 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17021 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17051 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17073 | 1 | — | 0260-volume.js |
| shapeTo3d | 17075 | 7 | — | 0260-volume.js |
| buildVolume3d | 17082 | 143 | — | 0260-volume.js |
| volumeAuto | 17227 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17239 | 6 | — | 0260-volume.js |
| drawSphere | 17247 | 26 | — | 0260-volume.js |
| clearVolume | 17274 | 8 | — | 0260-volume.js |
| setVolumeShade | 17284 | 15 | — | 0260-volume.js |
| solidNow | 17307 | 7 | — | 0260-volume.js |
| showSolidValues | 17314 | 17 | — | 0260-volume.js |
| solidRefresh | 17332 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17337 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17344 | 30 | — | 0260-volume.js |
| volumeSetup | 17375 | 10 | — | 0260-volume.js |
| realRegion | 17395 | 10 | — | 0260-volume.js |
| findRealRegion | 17405 | 58 | — | 0260-volume.js |
| signChanges | 17464 | 9 | — | 0260-volume.js |
| polar | 17473 | 1 | — | 0260-volume.js |
| regionExpr | 17476 | 6 | — | 0260-volume.js |
| regionNumeric | 17484 | 10 | — | 0260-volume.js |
| regionDigits | 17495 | 1 | — | 0260-volume.js |
| regionExact | 17501 | 1 | — | 0260-volume.js |
| regionIntegral | 17504 | 9 | — | 0260-volume.js |
| aboutValue | 17514 | 1 | — | 0260-volume.js |
| computeVolume | 17517 | 32 | — | 0260-volume.js |
| encOffer | 17552 | 9 | — | 0260-volume.js |
| computeSurface | 17563 | 64 | — | 0260-volume.js |
| encD | 17650 | 1 | — | 0260-volume.js |
| encGrid | 17652 | 5 | — | 0260-volume.js |
| encParts | 17658 | 22 | — | 0260-volume.js |
| encEdge | 17682 | 14 | — | 0260-volume.js |
| nearSimples | 17697 | 12 | — | 0260-volume.js |
| nearSimple | 17709 | 1 | — | 0260-volume.js |
| shiftSq | 17711 | 1 | — | 0260-volume.js |
| encValues | 17713 | 1 | — | 0260-volume.js |
| encRound | 17715 | 39 | — | 0260-volume.js |
| encRect | 17756 | 33 | — | 0260-volume.js |
| encSum | 17791 | 28 | — | 0260-volume.js |
| encNumeric | 17821 | 6 | — | 0260-volume.js |
| encText | 17828 | 12 | — | 0260-volume.js |
| encExpr | 17842 | 13 | — | 0260-volume.js |
| encIntegral | 17857 | 20 | — | 0260-volume.js |
| encRegion | 17880 | 34 | — | 0260-volume.js |
| computeEnclosed | 17915 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18005 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18006 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18019 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18031 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18052 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18054 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18154 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18227 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18244 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18244 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18246 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18253 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18268 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18276 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18282 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18316 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18326 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18338 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18422 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18428 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18437 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18509 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18511 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18520 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18545 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18576 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18642 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18662 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18675 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18686 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18687 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18693 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18743 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18744 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18750 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18774 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18783 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18814 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18821 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18824 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18831 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18849 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18853 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18877 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18884 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18889 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18890 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19074 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19087 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19137 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19145 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19161 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19195 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19213 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19214 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19221 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19227 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19239 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19244 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19259 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19278 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19299 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19349 | 10 | — | 0290-3d-plot-1.js |
| labText | 19360 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19363 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19364 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19375 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19390 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19395 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19414 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19429 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19458 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19460 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19462 | 1 | — | 0290-3d-plot-1.js |
| digits | 19464 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19474 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19478 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19485 | 29 | — | 0290-3d-plot-1.js |
| digText | 19515 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19524 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19526 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19528 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19532 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19544 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19624 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19633 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19649 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19656 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19829 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19856 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19885 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19906 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19918 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19931 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19944 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20002 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20005 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20034 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20112 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20143 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20184 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20229 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20236 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20242 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20251 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20256 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20262 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20263 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20264 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20268 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20269 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20270 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20278 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20330 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20354 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20411 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20441 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20472 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20496 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20503 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20558 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20565 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20776 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20795 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20838 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20841 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20842 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20844 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20848 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20854 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20969 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21018 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21038 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21173 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21186 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21243 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21364 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21529 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21572 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21772 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21793 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21795 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21806 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21825 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21856 | 1 | — | 0310-3d-plot-3.js |
| pp | 21858 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21861 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21868 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21878 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21885 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21923 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21963 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21971 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21978 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22008 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22010 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22017 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22034 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22048 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22123 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22238 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22308 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22337 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22390 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22415 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22474 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22486 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22738 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22742 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23525 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23538 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23559 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23590 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23810 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23811 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23813 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23823 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23829 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23835 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23846 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23847 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23860 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23893 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23907 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23927 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23950 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23974 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23995 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24010 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24030 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24056 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24066 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24090 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24103 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24129 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24666 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24672 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24674 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24693 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24751 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24755 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24761 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24769 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24781 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24985 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24988 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24991 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24992 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24993 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25019 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25026 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25038 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25047 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25067 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25090 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25096 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25100 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25119 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25157 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25201 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25235 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25237 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25238 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25244 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25246 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25258 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25271 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25283 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25294 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25313 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25326 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25348 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25355 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25367 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25372 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25417 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25445 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25460 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25497 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25565 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25785 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25810 | 14 | — | 0380-user-definitions.js |
| noteNames | 25825 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25844 | 8 | — | 0380-user-definitions.js |
| defineAgain | 25852 | 27 | — | 0380-user-definitions.js |
| renameDef | 25883 | 9 | — | 0380-user-definitions.js |
| defsNow | 25893 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25899 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25915 | 1 | — | 0380-user-definitions.js |
| openDefs | 25916 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26060 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26068 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26087 | 9 | — | 0390-exchange-rates.js |
| openRates | 26096 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26130 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26140 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26141 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26150 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26161 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26171 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26215 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26236 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26248 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26261 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26274 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26275 | 28 | — | 0400-history-search-selection.js |
| selKey | 26308 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26309 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26333 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26358 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26366 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26395 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26403 | 12 | — | 0400-history-search-selection.js |
| selMore | 26415 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26488 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26493 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26505 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26506 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26522 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26531 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26556 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26581 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26595 | 7 | — | 0410-memory-keys.js |
| showMemory | 26602 | 9 | — | 0410-memory-keys.js |
| memOp | 26617 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26634 | 3 | — | 0410-memory-keys.js |
| memAdd | 26637 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26692 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26697 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26714 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26724 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26730 | 5 | — | 0420-what-is-new.js |
| closeNews | 26737 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26738 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26789 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26812 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26813 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26816 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26827 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26829 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26858 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26868 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26873 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26882 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26932 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26934 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26950 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26959 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26968 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26986 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27008 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27026 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27035 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27052 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27055 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27061 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27070 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27080 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27091 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27115 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27136 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27137 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27151 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27157 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27163 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27178 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27282 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27289 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27317 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27323 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27332 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27339 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27346 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27348 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27354 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27359 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27364 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27365 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27366 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27375 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27380 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27391 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27398 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27422 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27425 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27442 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27473 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27480 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27483 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27486 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27490 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27501 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27520 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27739 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27757 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27759 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27767 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27770 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27779 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27786 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27793 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27821 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27822 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27826 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27838 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27852 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27914 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27947 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28035 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28048 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28081 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28145 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28147 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28185 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28192 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28195 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28199 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28201 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28204 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28211 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28214 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28216 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28238 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28297 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28307 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28317 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28415 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28489 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28538 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28612 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28652 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28658 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28716 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28723 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28725 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28745 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28746 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28747 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28749 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28752 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28753 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28799 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28814 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28818 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28824 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28830 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28876 | 1 | — | 0450-conversion.js |
| fuelFrom | 28877 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28880 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28899 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28901 | 5 | — | 0460-statistics-1.js |
| statNum | 28907 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28922 | 5 | — | 0460-statistics-1.js |
| statVal | 28931 | 4 | — | 0460-statistics-1.js |
| statPlain | 28943 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28954 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28966 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28978 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28991 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28998 | 4 | — | 0460-statistics-1.js |
| statMedian | 29008 | 1 | — | 0460-statistics-1.js |
| statSum | 29012 | 5 | — | 0460-statistics-1.js |
| statOne | 29018 | 17 | — | 0460-statistics-1.js |
| allSame | 29038 | 1 | — | 0460-statistics-1.js |
| statLine | 29041 | 17 | — | 0460-statistics-1.js |
| statR2 | 29060 | 10 | — | 0460-statistics-1.js |
| statModels | 29071 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29190 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29203 | 18 | — | 0460-statistics-1.js |
| slipKey | 29249 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29251 | 155 | — | 0460-statistics-1.js |
| importDecode | 29421 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29438 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29459 | 7 | — | 0460-statistics-1.js |
| importParse | 29467 | 33 | — | 0460-statistics-1.js |
| importFailText | 29500 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29511 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29526 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29601 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29625 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29631 | 2 | — | 0460-statistics-1.js |
| noteWord | 29635 | 1 | — | 0460-statistics-1.js |
| noteUses | 29637 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29651 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30325 | 9 | — | 0460-statistics-1.js |
| DISTS | 30335 | 7 | — | 0460-statistics-1.js |
| distCheck | 30344 | 7 | — | 0460-statistics-1.js |
| distPdf | 30352 | 14 | — | 0460-statistics-1.js |
| distMoments | 30387 | 7 | — | 0470-statistics-2.js |
| distRange | 30394 | 8 | — | 0470-statistics-2.js |
| distExpr | 30408 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30425 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30468 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30496 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30512 | 8 | — | 0470-statistics-2.js |
| tickNum | 30520 | 1 | — | 0470-statistics-2.js |
| binStep | 30524 | 10 | — | 0470-statistics-2.js |
| statPoly | 30535 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30556 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30558 | 1 | — | 0470-statistics-2.js |
| statsNow | 30564 | 1 | — | 0470-statistics-2.js |
| statsWith | 30571 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30583 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30606 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30620 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31358 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31745 | 1 | — | 0480-tools-1.js |
| toolMatches | 31746 | 6 | — | 0480-tools-1.js |
| toolTexts | 31757 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31770 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31779 | 4 | — | 0480-tools-1.js |
| toolMoment | 31788 | 1 | — | 0480-tools-1.js |
| toolCopy | 31789 | 1 | — | 0480-tools-1.js |
| toolKeep | 31790 | 1 | — | 0480-tools-1.js |
| toolMemo | 31792 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31793 | 1 | — | 0480-tools-1.js |
| itApi | 31794 | 8 | — | 0480-tools-1.js |
| loadCAD | 31803 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31809 | 4 | — | 0480-tools-1.js |
| cadApi | 31813 | 12 | — | 0480-tools-1.js |
| openCAD | 31825 | 4 | — | 0480-tools-1.js |
| pickCad | 31831 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31856 | 8 | — | 0480-tools-1.js |
| cadArrived | 31864 | 26 | — | 0480-tools-1.js |
| loadAR | 31891 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31894 | 4 | — | 0480-tools-1.js |
| arApi | 31900 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31907 | 3 | — | 0480-tools-1.js |
| loadTech | 31913 | 4 | — | 0480-tools-1.js |
| jsonOf | 31917 | 1 | — | 0480-tools-1.js |
| techApi | 31918 | 23 | — | 0480-tools-1.js |
| openTech | 31941 | 3 | — | 0480-tools-1.js |
| addToolLine | 31946 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31960 | 1 | — | 0480-tools-1.js |
| itKindOf | 31965 | 15 | — | 0480-tools-1.js |
| itWork | 31980 | 4 | — | 0480-tools-1.js |
| itPreview | 31985 | 8 | — | 0480-tools-1.js |
| itCommit | 31994 | 8 | — | 0480-tools-1.js |
| updateItBand | 32005 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32021 | 3 | — | 0480-tools-1.js |
| useTool | 32024 | 11 | — | 0480-tools-1.js |
| toolRow | 32035 | 5 | — | 0480-tools-1.js |
| openTools | 32040 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32106 | 2 | — | 0480-tools-1.js |
| PV | 32109 | 23 | — | 0480-tools-1.js |
| PHYS | 32134 | 144 | — | 0480-tools-1.js |
| sigDigits | 32279 | 8 | — | 0480-tools-1.js |
| sigRound | 32289 | 13 | — | 0480-tools-1.js |
| unitShow | 32303 | 1 | — | 0480-tools-1.js |
| supNum | 32304 | 1 | — | 0480-tools-1.js |
| unitDim | 32307 | 8 | — | 0480-tools-1.js |
| physValue | 32317 | 15 | — | 0480-tools-1.js |
| physParse | 32333 | 6 | — | 0480-tools-1.js |
| physSolve | 32340 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32381 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32582 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32583 | 1 | — | 0480-tools-1.js |
| prRng | 32586 | 5 | — | 0480-tools-1.js |
| prGcd | 32591 | 1 | — | 0480-tools-1.js |
| prQ | 32592 | 1 | — | 0480-tools-1.js |
| prQtext | 32593 | 1 | — | 0480-tools-1.js |
| prPoly | 32596 | 9 | — | 0480-tools-1.js |
| prMake | 32606 | 75 | — | 0480-tools-1.js |
| prSteps | 32682 | 1 | — | 0480-tools-1.js |
| prAsk | 32683 | 6 | — | 0480-tools-1.js |
| prAnswer | 32690 | 8 | — | 0480-tools-1.js |
| prParts | 32699 | 7 | — | 0480-tools-1.js |
| prJudge | 32707 | 23 | — | 0480-tools-1.js |
| prHint | 32731 | 11 | — | 0480-tools-1.js |
| prRedo | 32742 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32743 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32744 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32748 | 2 | — | 0480-tools-1.js |
| prIsIT | 32750 | 1 | — | 0480-tools-1.js |
| prSub | 32751 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32752 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32753 | 76 | — | 0480-tools-1.js |
| prAskIT | 32829 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32855 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32867 | 18 | — | 0480-tools-1.js |
| prHintIT | 32886 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32914 | 32 | — | 0480-tools-1.js |
| itGoName | 33062 | 6 | — | 0490-tools-2.js |
| itGo | 33068 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33073 | 23 | — | 0490-tools-2.js |
| openITIndex | 33096 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33110 | 13 | — | 0490-tools-2.js |
| prPrint | 33123 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33133 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33243 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33327 | 1 | — | 0490-tools-2.js |
| cardOf | 33336 | 1 | — | 0490-tools-2.js |
| levelName | 33337 | 1 | — | 0490-tools-2.js |
| openLearn | 33338 | 30 | — | 0490-tools-2.js |
| cardGraph | 33369 | 34 | — | 0490-tools-2.js |
| cardExample | 33407 | 18 | — | 0490-tools-2.js |
| cardSection | 33425 | 1 | — | 0490-tools-2.js |
| symLearned | 33442 | 1 | — | 0490-tools-2.js |
| symDictInto | 33443 | 26 | — | 0490-tools-2.js |
| symExample | 33473 | 7 | — | 0490-tools-2.js |
| symSlider | 33481 | 25 | — | 0490-tools-2.js |
| openSymCard | 33507 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33534 | 33 | — | 0490-tools-2.js |
| openCard | 33568 | 34 | — | 0490-tools-2.js |
| autoArgs | 33603 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33613 | 27 | — | 0490-tools-2.js |
| keyWhere | 33644 | 8 | — | 0490-tools-2.js |
| howShown | 33652 | 1 | — | 0490-tools-2.js |
| howGo | 33653 | 1 | — | 0490-tools-2.js |
| howRow | 33654 | 9 | — | 0490-tools-2.js |
| cardForLine | 33664 | 24 | — | 0490-tools-2.js |
| cardKeys | 33689 | 1 | — | 0490-tools-2.js |
| cardHow | 33694 | 7 | — | 0490-tools-2.js |
| lsE | 33702 | 1 | — | 0490-tools-2.js |
| lsS | 33703 | 1 | — | 0490-tools-2.js |
| ownText | 33705 | 1 | — | 0490-tools-2.js |
| lessonFill | 33716 | 10 | — | 0490-tools-2.js |
| prHow | 33728 | 1 | — | 0490-tools-2.js |
| unitSheet | 33731 | 10 | — | 0490-tools-2.js |
| newestLine | 33744 | 1 | — | 0490-tools-2.js |
| openToolId | 33745 | 1 | — | 0490-tools-2.js |
| open3dTry | 33746 | 7 | — | 0490-tools-2.js |
| needLine | 33753 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33754 | 36 | — | 0490-tools-2.js |
| openAppCard | 33790 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33809 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33814 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33822 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33834 | 8 | — | 0500-lists.js |
| openLists | 33842 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33852 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33919 | 2 | — | 0510-result-actions.js |
| copyActs | 33921 | 1 | — | 0510-result-actions.js |
| valueSheet | 33922 | 6 | — | 0510-result-actions.js |
| resultSheet | 33936 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33949 | 7 | — | 0510-result-actions.js |
| keepResult | 33963 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34136 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34341 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34378 | 11 | — | 0520-settings.js |
| fitBar | 34395 | 8 | — | 0520-settings.js |
| fitEntry | 34413 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34429 | 10 | — | 0520-settings.js |
| precisionSheet | 34440 | 14 | — | 0520-settings.js |
| cycle | 34454 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34480 | 5 | — | 0530-about.js |
| shareApp | 34486 | 6 | — | 0530-about.js |
| sendFeedback | 34494 | 9 | — | 0530-about.js |
| openAbout | 34503 | 51 | — | 0530-about.js |
| loadLicenses | 34555 | 10 | — | 0530-about.js |
| openLicenses | 34565 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34595 | 1 | — | 0540-pro.js |
| proPrompt | 34601 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34638 | 5 | — | 0540-pro.js |
| openTerms | 34646 | 1 | — | 0540-pro.js |
| cautionLine | 34652 | 4 | — | 0540-pro.js |
| joinSentences | 34657 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34662 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34674 | 1 | — | 0540-pro.js |
| PRO_LINE | 34676 | 24 | — | 0540-pro.js |
| PRO_INFO | 34701 | 32 | — | 0540-pro.js |
| proFeatures | 34737 | 7 | — | 0540-pro.js |
| proIco | 34767 | 6 | — | 0540-pro.js |
| freeFeatures | 34774 | 6 | — | 0540-pro.js |
| openPro | 34780 | 7 | — | 0540-pro.js |
| proStrip | 34791 | 18 | — | 0540-pro.js |
| fillPro | 34809 | 78 | — | 0540-pro.js |
| buyPro | 34887 | 4 | — | 0540-pro.js |
| restorePro | 34891 | 5 | — | 0540-pro.js |
| proChanged | 34897 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34913 | 30 | — | 0550-export.js |
| plainNumber | 34948 | 4 | — | 0550-export.js |
| clearHistImport | 34960 | 4 | histImport | 0550-export.js |
| importHistory | 34964 | 6 | histImport | 0550-export.js |
| csvContext | 34985 | 6 | — | 0550-export.js |
| readContext | 34991 | 13 | — | 0550-export.js |
| mapSnapshot | 35004 | 1 | — | 0550-export.js |
| fitFormOk | 35009 | 1 | — | 0550-export.js |
| histArith | 35010 | 1 | — | 0550-export.js |
| histValueOk | 35011 | 1 | — | 0550-export.js |
| saysExact | 35014 | 1 | — | 0550-export.js |
| keptValueOk | 35015 | 1 | — | 0550-export.js |
| histDec | 35023 | 1 | — | 0550-export.js |
| histKindCell | 35031 | 1 | — | 0550-export.js |
| histValueCell | 35038 | 1 | — | 0550-export.js |
| histSolFits | 35041 | 9 | — | 0550-export.js |
| histValueFits | 35053 | 21 | — | 0550-export.js |
| histToolFromFile | 35078 | 15 | — | 0550-export.js |
| withZeros | 35095 | 1 | — | 0550-export.js |
| histKeyExpr | 35096 | 1 | — | 0550-export.js |
| histFromComma | 35098 | 7 | — | 0550-export.js |
| histFromFile | 35109 | 6 | — | 0550-export.js |
| histExprFromFile | 35118 | 4 | — | 0550-export.js |
| histMinute | 35124 | 1 | — | 0550-export.js |
| histFileSame | 35137 | 23 | — | 0550-export.js |
| histAnswerKey | 35163 | 6 | — | 0550-export.js |
| histSameLine | 35172 | 2 | — | 0550-export.js |
| renumberRead | 35178 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35193 | 6 | — | 0550-export.js |
| parseHistoryFile | 35200 | 91 | — | 0550-export.js |
| histCsvKey | 35316 | 1 | — | 0550-export.js |
| readHistoryFile | 35325 | 85 | histPinned | 0550-export.js |
| historyFileText | 35414 | 1 | — | 0550-export.js |
| exportHistory | 35417 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35448 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35453 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35461 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35471 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35477 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35486 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35504 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35534 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35557 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35564 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35599 | 7 | — | 0570-back-pause.js |
| resetKeys | 35610 | 5 | — | 0570-back-pause.js |
| resetSheet | 35615 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35640 | 12 | — | 0570-back-pause.js |
| undoReady | 35654 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35658 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35660 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35663 | 7 | — | 0570-back-pause.js |
| resetAll | 35670 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35700 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35709 | 23 | — | 0570-back-pause.js |
| defsOf | 35732 | 1 | — | 0570-back-pause.js |
| namesGone | 35734 | 10 | — | 0570-back-pause.js |
| putBackLater | 35747 | 7 | — | 0570-back-pause.js |
| lostSheet | 35756 | 10 | — | 0570-back-pause.js |
| resetUndo | 35766 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35827 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35836 | 4 | — | 0570-back-pause.js |
| plainObj | 35840 | 1 | — | 0570-back-pause.js |
| keptInner | 35842 | 1 | — | 0570-back-pause.js |
| nameOk | 35844 | 1 | — | 0570-back-pause.js |
| textOk | 35845 | 1 | — | 0570-back-pause.js |
| defVarOk | 35846 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35847 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35850 | 2 | — | 0570-back-pause.js |
| backupValue | 35853 | 57 | — | 0570-back-pause.js |
| backupCheck | 35913 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35962 | 4 | — | 0570-back-pause.js |
| utf8Size | 35987 | 10 | — | 0570-back-pause.js |
| megabytes | 35997 | 1 | — | 0570-back-pause.js |
| groupedInt | 35998 | 1 | — | 0570-back-pause.js |
| backupOver | 36000 | 35 | — | 0570-back-pause.js |
| backupData | 36036 | 24 | — | 0570-back-pause.js |
| backupExport | 36060 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36097 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36111 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36129 | 13 | — | 0570-back-pause.js |
| backupArrived | 36143 | 7 | — | 0570-back-pause.js |
| backupSheet | 36151 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36181 | 1 | — | 0570-back-pause.js |
| defineEach | 36183 | 12 | — | 0570-back-pause.js |
| backupApply | 36195 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36246 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36247 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36280 | 3 | — | 0580-boot.js |
| activeSkin | 36283 | 1 | — | 0580-boot.js |
| skinFace | 36285 | 6 | — | 0580-boot.js |
| openSettingAt | 36292 | 8 | — | 0580-boot.js |
| openThemes | 36301 | 5 | — | 0580-boot.js |
| closeSkinTip | 36311 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36312 | 21 | skinTip | 0580-boot.js |
| tellBars | 36336 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36346 | 7 | — | 0580-boot.js |
| addKeyHint | 36354 | 4 | — | 0580-boot.js |
| syncKeyHints | 36358 | 6 | — | 0580-boot.js |
| fitKeyHints | 36366 | 13 | — | 0580-boot.js |
| applyTheme | 36380 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36411 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36435 | 20 | — | 0580-boot.js |
| chooseLanguage | 36458 | 5 | — | 0580-boot.js |
| langAutoLabel | 36464 | 5 | — | 0580-boot.js |
| langAutoNote | 36469 | 1 | — | 0580-boot.js |
| setLanguage | 36470 | 25 | — | 0580-boot.js |
| boot | 36519 | 28 | — | 0580-boot.js |
| startupMark | 36552 | 8 | — | 0580-boot.js |
| startEngine | 36560 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
