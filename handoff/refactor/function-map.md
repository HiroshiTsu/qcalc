# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,630、ページの関数の一番上の関数 1,620、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22747 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30633 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29664 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24134 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5032 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22491 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25570 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27531 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13370 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34149 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16301 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24786 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21577 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32394 | 193 | tools | 0480-tools-1.js |
| openWhole | 8768 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18895 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31371 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20570 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19661 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16524 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21369 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29264 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11110 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32147 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17087 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25923 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16046 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4511 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15798 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14073 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11271 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1722 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2714 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27765 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1589 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10498 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1729 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2219 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2455 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26093 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7897 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2679 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26221 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29537 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1726 | 47 | 2 | keepLine, releaseKept |
| histSel | 1704 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1731 | 7 | 2 | liveCell, liveCellOff |
| page | 2013 | 7 | 2 | setPage, settingsChanged |
| sugData | 12191 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1706 | 5 | 2 | memAdd, memOp |
| backupTip | 36258 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1704 | 4 | 2 | closeNews, showNews |
| fromBand | 1732 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5001 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 5001 | 3 | 2 | commit, commitWork |
| skinTip | 36323 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1704 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1731 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1802 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1730 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5001 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11648 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12191 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34970 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26969 | 4 | 1 | digitsMark |
| histReveal | 1735 | 3 | 1 | revealHistLine |
| pinch | 1862 | 3 | 1 | bindPinch |
| engineName | 34483 | 3 | 1 | startEngine |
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
| resolveRefs | 7315 | 20 | — | 0120-giac-3.js |
| putAns | 7338 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7349 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7351 | 1 | — | 0120-giac-3.js |
| rowValue | 7382 | 8 | — | 0120-giac-3.js |
| insertText | 7393 | 1 | — | 0120-giac-3.js |
| wrapValue | 7394 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7397 | 7 | — | 0120-giac-3.js |
| roundHowText | 7405 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7411 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7417 | 1 | — | 0120-giac-3.js |
| sureZeros | 7422 | 5 | — | 0120-giac-3.js |
| farFrom | 7428 | 8 | — | 0120-giac-3.js |
| halfUlp | 7437 | 1 | — | 0120-giac-3.js |
| keptValue | 7445 | 7 | — | 0120-giac-3.js |
| applyUnc | 7454 | 1 | — | 0120-giac-3.js |
| settlePM | 7459 | 1 | — | 0120-giac-3.js |
| settleUnc | 7464 | 22 | — | 0120-giac-3.js |
| pmRight | 7503 | 1 | — | 0120-giac-3.js |
| lossKind | 7504 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7519 | 1 | — | 0120-giac-3.js |
| lossFound | 7522 | 18 | — | 0120-giac-3.js |
| settleLoss | 7542 | 34 | — | 0120-giac-3.js |
| lossPreview | 7578 | 6 | — | 0120-giac-3.js |
| decParts | 7586 | 1 | — | 0120-giac-3.js |
| sigDigits | 7588 | 1 | — | 0120-giac-3.js |
| roundSig | 7590 | 1 | — | 0120-giac-3.js |
| decAgree | 7592 | 1 | — | 0120-giac-3.js |
| curPrecision | 7594 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7598 | 1 | — | 0120-giac-3.js |
| ansBack | 7614 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7632 | 1 | — | 0120-giac-3.js |
| bigGet | 7638 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7641 | 1 | — | 0120-giac-3.js |
| bigTried | 7642 | 1 | — | 0120-giac-3.js |
| hpGet | 7643 | 1 | — | 0120-giac-3.js |
| selUnc | 7647 | 5 | — | 0120-giac-3.js |
| lineUsable | 7653 | 1 | — | 0120-giac-3.js |
| refApprox | 7655 | 6 | — | 0120-giac-3.js |
| refineRefs | 7665 | 36 | — | 0120-giac-3.js |
| askExact | 7707 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7715 | 10 | — | 0120-giac-3.js |
| knowSure | 7727 | 26 | — | 0120-giac-3.js |
| sureRefs | 7754 | 1 | — | 0120-giac-3.js |
| lineAgain | 7760 | 1 | — | 0120-giac-3.js |
| ungrouped | 7761 | 1 | — | 0120-giac-3.js |
| bigExact | 7762 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7803 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7815 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7821 | 4 | — | 0120-giac-3.js |
| insertResult | 7826 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7864 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7873 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7875 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7881 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7882 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7890 | 1 | — | 0120-giac-3.js |
| renderHistory | 7898 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7937 | 4 | — | 0120-giac-3.js |
| drawOlder | 7941 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7956 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7960 | 12 | — | 0120-giac-3.js |
| historyItem | 7973 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8036 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8062 | 16 | — | 0120-giac-3.js |
| oneItems | 8084 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8085 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8086 | 11 | — | 0120-giac-3.js |
| oneLines | 8097 | 14 | — | 0120-giac-3.js |
| edgeFade | 8113 | 6 | — | 0120-giac-3.js |
| fadeSel | 8123 | 1 | — | 0120-giac-3.js |
| fadesIn | 8124 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8137 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8146 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8172 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8223 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8224 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8232 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8266 | 93 | — | 0120-giac-3.js |
| functionOfX | 8362 | 8 | — | 0120-giac-3.js |
| outerParens | 8371 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8390 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8449 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8459 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8469 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8482 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8486 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8498 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8500 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8513 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8516 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8536 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8542 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8543 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8550 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8580 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8581 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8585 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8603 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8721 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8768 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8954 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9016 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9048 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9069 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10183 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10197 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10200 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10206 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10207 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10224 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10228 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10229 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10241 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10251 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10313 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10353 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10482 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10524 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10531 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10532 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10544 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10545 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10546 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10547 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10553 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10579 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10587 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10653 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10695 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10704 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10713 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10722 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10732 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10746 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10762 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10767 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10779 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10780 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10782 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10785 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10791 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10804 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10805 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10807 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10814 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10832 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10843 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10848 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10862 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10877 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10891 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10892 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10941 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10943 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10986 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11004 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11012 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11033 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11034 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11046 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11062 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11096 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11110 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11263 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11272 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11290 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11299 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11320 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11326 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11347 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11353 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11363 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11378 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11410 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11415 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11454 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11483 | 17 | — | 0150-a-line-of-the.js |
| panel | 11502 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11547 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11620 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11628 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11649 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11654 | 14 | — | 0160-examples.js |
| runStarter | 11668 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11678 | 1 | — | 0160-examples.js |
| useExample | 11820 | 5 | — | 0160-examples.js |
| openExamples | 11825 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11859 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11894 | 7 | — | 0170-catalogs.js |
| catName | 11938 | 1 | — | 0170-catalogs.js |
| openCatalog | 12057 | 73 | — | 0170-catalogs.js |
| catalogRow | 12130 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12164 | 11 | — | 0170-catalogs.js |
| useItem | 12175 | 5 | — | 0170-catalogs.js |
| unitText | 12217 | 5 | — | 0170-catalogs.js |
| loadSugData | 12222 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12229 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12257 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12273 | 15 | — | 0170-catalogs.js |
| unitsIn | 12290 | 14 | — | 0170-catalogs.js |
| unitNote | 12304 | 1 | — | 0170-catalogs.js |
| conversionChips | 12339 | 13 | — | 0170-catalogs.js |
| nameChips | 12354 | 40 | — | 0170-catalogs.js |
| unitCategory | 12395 | 4 | — | 0170-catalogs.js |
| showSuggest | 12399 | 11 | — | 0170-catalogs.js |
| applySuggest | 12411 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12432 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12474 | 62 | — | 0170-catalogs.js |
| argContext | 12541 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12559 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12595 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12623 | 1 | — | 0180-plot.js |
| topParts | 12625 | 12 | — | 0180-plot.js |
| topEquals | 12638 | 9 | — | 0180-plot.js |
| polarText | 12648 | 1 | — | 0180-plot.js |
| lineItems | 12650 | 28 | — | 0180-plot.js |
| equal2dKey | 12682 | 1 | — | 0180-plot.js |
| equal2dFor | 12683 | 9 | — | 0180-plot.js |
| plotItems | 12692 | 7 | — | 0180-plot.js |
| itemDefines | 12702 | 1 | — | 0180-plot.js |
| boxKind | 12717 | 1 | — | 0180-plot.js |
| tRange | 12719 | 1 | — | 0180-plot.js |
| sampleCurve | 12721 | 27 | — | 0180-plot.js |
| marchCells | 12750 | 48 | — | 0180-plot.js |
| gridAxis | 12798 | 1 | — | 0180-plot.js |
| computeImplicit | 12800 | 50 | — | 0180-plot.js |
| implicitWindow | 12851 | 8 | — | 0180-plot.js |
| shownExpr | 12862 | 1 | — | 0180-plot.js |
| setItems | 12863 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12903 | 1 | — | 0190-sliders.js |
| sliderLetters | 12905 | 10 | — | 0190-sliders.js |
| withSliders | 12916 | 8 | — | 0190-sliders.js |
| sliderOf | 12927 | 9 | — | 0190-sliders.js |
| sliderSet | 12936 | 5 | — | 0190-sliders.js |
| sliderValues | 12941 | 5 | — | 0190-sliders.js |
| sliderShown | 12946 | 1 | — | 0190-sliders.js |
| sliderBox | 12949 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13077 | 22 | — | 0190-sliders.js |
| sliderGif | 13101 | 39 | — | 0190-sliders.js |
| frameWithBand | 13141 | 12 | — | 0190-sliders.js |
| closedCurve | 13155 | 6 | — | 0190-sliders.js |
| selfCrossings | 13167 | 35 | — | 0190-sliders.js |
| crossesItself | 13202 | 38 | — | 0190-sliders.js |
| overlapShare | 13243 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13279 | 1 | — | 0190-sliders.js |
| curveValue | 13280 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13296 | 23 | — | 0190-sliders.js |
| computeCurves | 13319 | 12 | — | 0190-sliders.js |
| curvesBox | 13332 | 8 | — | 0190-sliders.js |
| drawCurves | 13340 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13360 | 10 | — | 0190-sliders.js |
| openPlot | 13370 | 207 | — | 0190-sliders.js |
| openPlotWith | 13585 | 30 | — | 0190-sliders.js |
| askEngine | 13620 | 4 | — | 0190-sliders.js |
| askNumber | 13629 | 4 | — | 0190-sliders.js |
| askText | 13635 | 1 | — | 0190-sliders.js |
| withoutC | 13639 | 8 | — | 0190-sliders.js |
| applyPending | 13648 | 45 | — | 0190-sliders.js |
| compute | 13693 | 98 | — | 0190-sliders.js |
| autoView | 13791 | 50 | — | 0190-sliders.js |
| ctlRoom | 13842 | 4 | — | 0190-sliders.js |
| withoutRoom | 13847 | 5 | — | 0190-sliders.js |
| gifRoom | 13853 | 5 | — | 0190-sliders.js |
| niceStep | 13858 | 6 | — | 0190-sliders.js |
| engineNum | 13866 | 3 | — | 0190-sliders.js |
| fmt | 13870 | 7 | — | 0190-sliders.js |
| gridValues | 13879 | 8 | — | 0190-sliders.js |
| viewOk | 13888 | 4 | — | 0190-sliders.js |
| draw | 13892 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14003 | 27 | — | 0190-sliders.js |
| shortValue | 14032 | 10 | — | 0190-sliders.js |
| zoom | 14042 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14073 | 134 | — | 0190-sliders.js |
| showPoint | 14207 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14233 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14281 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14282 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14287 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14303 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14307 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14308 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14323 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14352 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14362 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14383 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14439 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14440 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14442 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14446 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14457 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14468 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14478 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14504 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14520 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14541 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14548 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14555 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14574 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14592 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14594 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14607 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14636 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14641 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14654 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14662 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14664 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14684 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14707 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14713 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14720 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14739 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14770 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14782 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14795 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14797 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14802 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14808 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14809 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14811 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14812 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14819 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14830 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14858 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14926 | 62 | — | 0230-area.js |
| syncAreaBox | 14989 | 8 | — | 0230-area.js |
| setAreaOpen | 14999 | 11 | — | 0230-area.js |
| revToggled | 15012 | 11 | — | 0230-area.js |
| revFailed | 15031 | 6 | — | 0230-area.js |
| revLit | 15037 | 1 | — | 0230-area.js |
| revTo3d | 15038 | 25 | — | 0230-area.js |
| revHint | 15065 | 13 | — | 0230-area.js |
| revReady | 15080 | 7 | — | 0230-area.js |
| buildShapes | 15091 | 27 | — | 0230-area.js |
| buildShapes2d | 15118 | 1 | — | 0230-area.js |
| drawShape2d | 15121 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15133 | 23 | — | 0230-area.js |
| areaG | 15156 | 1 | — | 0230-area.js |
| areaTyped | 15160 | 1 | — | 0230-area.js |
| areaPairChanged | 15161 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15233 | 16 | — | 0230-area.js |
| findCrossings | 15253 | 35 | — | 0230-area.js |
| crossingsOver | 15291 | 12 | — | 0230-area.js |
| niceNumber | 15305 | 14 | — | 0230-area.js |
| short | 15319 | 1 | — | 0230-area.js |
| numberPart | 15321 | 4 | — | 0230-area.js |
| splitRoots | 15326 | 8 | — | 0230-area.js |
| computeArea | 15337 | 11 | — | 0230-area.js |
| areaNotDrawn | 15349 | 10 | — | 0230-area.js |
| areaKey | 15360 | 4 | — | 0230-area.js |
| showAreaMode | 15364 | 7 | — | 0230-area.js |
| setAreaMode | 15371 | 11 | — | 0230-area.js |
| revealArea | 15383 | 9 | — | 0230-area.js |
| computeAreaOnly | 15393 | 75 | — | 0230-area.js |
| seriesY | 15470 | 11 | — | 0230-area.js |
| drawArea | 15481 | 88 | — | 0230-area.js |
| fmtK | 15570 | 5 | — | 0230-area.js |
| revState | 15576 | 4 | — | 0230-area.js |
| revUndoable | 15580 | 12 | — | 0230-area.js |
| revRestore | 15592 | 7 | — | 0230-area.js |
| revOpen | 15600 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15619 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15620 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15622 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15627 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15639 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15642 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15657 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15691 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15698 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15706 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15727 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15737 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15741 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15796 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15798 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15936 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15963 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16046 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16190 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16222 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16235 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16251 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16252 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16254 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16266 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16279 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16286 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16290 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16301 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16507 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16524 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16689 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16707 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16710 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16734 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16754 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16761 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16786 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16799 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16865 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16978 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17013 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17026 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17056 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17078 | 1 | — | 0260-volume.js |
| shapeTo3d | 17080 | 7 | — | 0260-volume.js |
| buildVolume3d | 17087 | 143 | — | 0260-volume.js |
| volumeAuto | 17232 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17244 | 6 | — | 0260-volume.js |
| drawSphere | 17252 | 26 | — | 0260-volume.js |
| clearVolume | 17279 | 8 | — | 0260-volume.js |
| setVolumeShade | 17289 | 15 | — | 0260-volume.js |
| solidNow | 17312 | 7 | — | 0260-volume.js |
| showSolidValues | 17319 | 17 | — | 0260-volume.js |
| solidRefresh | 17337 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17342 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17349 | 30 | — | 0260-volume.js |
| volumeSetup | 17380 | 10 | — | 0260-volume.js |
| realRegion | 17400 | 10 | — | 0260-volume.js |
| findRealRegion | 17410 | 58 | — | 0260-volume.js |
| signChanges | 17469 | 9 | — | 0260-volume.js |
| polar | 17478 | 1 | — | 0260-volume.js |
| regionExpr | 17481 | 6 | — | 0260-volume.js |
| regionNumeric | 17489 | 10 | — | 0260-volume.js |
| regionDigits | 17500 | 1 | — | 0260-volume.js |
| regionExact | 17506 | 1 | — | 0260-volume.js |
| regionIntegral | 17509 | 9 | — | 0260-volume.js |
| aboutValue | 17519 | 1 | — | 0260-volume.js |
| computeVolume | 17522 | 32 | — | 0260-volume.js |
| encOffer | 17557 | 9 | — | 0260-volume.js |
| computeSurface | 17568 | 64 | — | 0260-volume.js |
| encD | 17655 | 1 | — | 0260-volume.js |
| encGrid | 17657 | 5 | — | 0260-volume.js |
| encParts | 17663 | 22 | — | 0260-volume.js |
| encEdge | 17687 | 14 | — | 0260-volume.js |
| nearSimples | 17702 | 12 | — | 0260-volume.js |
| nearSimple | 17714 | 1 | — | 0260-volume.js |
| shiftSq | 17716 | 1 | — | 0260-volume.js |
| encValues | 17718 | 1 | — | 0260-volume.js |
| encRound | 17720 | 39 | — | 0260-volume.js |
| encRect | 17761 | 33 | — | 0260-volume.js |
| encSum | 17796 | 28 | — | 0260-volume.js |
| encNumeric | 17826 | 6 | — | 0260-volume.js |
| encText | 17833 | 12 | — | 0260-volume.js |
| encExpr | 17847 | 13 | — | 0260-volume.js |
| encIntegral | 17862 | 20 | — | 0260-volume.js |
| encRegion | 17885 | 34 | — | 0260-volume.js |
| computeEnclosed | 17920 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18010 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18011 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18024 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18036 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18057 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18059 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18159 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18232 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18249 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18249 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18251 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18258 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18273 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18281 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18287 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18321 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18331 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18343 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18427 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18433 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18442 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18514 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18516 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18525 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18550 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18581 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18647 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18667 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18680 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18691 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18692 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18698 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18748 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18749 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18755 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18779 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18788 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18819 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18826 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18829 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18836 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18854 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18858 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18882 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18889 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18894 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18895 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19079 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19092 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19142 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19150 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19166 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19200 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19218 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19219 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19226 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19232 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19244 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19249 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19264 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19283 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19304 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19354 | 10 | — | 0290-3d-plot-1.js |
| labText | 19365 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19368 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19369 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19380 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19395 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19400 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19419 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19434 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19463 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19465 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19467 | 1 | — | 0290-3d-plot-1.js |
| digits | 19469 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19479 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19483 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19490 | 29 | — | 0290-3d-plot-1.js |
| digText | 19520 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19529 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19531 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19533 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19537 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19549 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19629 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19638 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19654 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19661 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19834 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19861 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19890 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19911 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19923 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19936 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19949 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20007 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20010 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20039 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20117 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20148 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20189 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20234 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20241 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20247 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20256 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20261 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20267 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20268 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20269 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20273 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20274 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20275 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20283 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20335 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20359 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20416 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20446 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20477 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20501 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20508 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20563 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20570 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20781 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20800 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20843 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20846 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20847 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20849 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20853 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20859 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20974 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21023 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21043 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21178 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21191 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21248 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21369 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21534 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21577 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21777 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21798 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21800 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21811 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21830 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21861 | 1 | — | 0310-3d-plot-3.js |
| pp | 21863 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21866 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21873 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21883 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21890 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21928 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21968 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21976 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21983 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22013 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22015 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22022 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22039 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22053 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22128 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22243 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22313 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22342 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22395 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22420 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22479 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22491 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22743 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22747 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23530 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23543 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23564 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23595 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23815 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23816 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23818 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23827 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23828 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23830 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23833 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23834 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23840 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23851 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23852 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23865 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23898 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23912 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23932 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23955 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23979 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24000 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24015 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24035 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24061 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24071 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24095 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24108 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24134 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24671 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24677 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24679 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24698 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24756 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24760 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24766 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24774 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24786 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24990 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24993 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24996 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24997 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24998 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25024 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25031 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25043 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25052 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25072 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25095 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25101 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25105 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25124 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25162 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25206 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25240 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25242 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25243 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25249 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25251 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25263 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25276 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25288 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25299 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25318 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25331 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25353 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25360 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25372 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25377 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25422 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25450 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25465 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25502 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25570 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25790 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25815 | 14 | — | 0380-user-definitions.js |
| noteNames | 25830 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 25849 | 8 | — | 0380-user-definitions.js |
| noArgument | 25858 | 1 | — | 0380-user-definitions.js |
| defineAgain | 25859 | 27 | — | 0380-user-definitions.js |
| renameDef | 25890 | 9 | — | 0380-user-definitions.js |
| defsNow | 25900 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25906 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25922 | 1 | — | 0380-user-definitions.js |
| openDefs | 25923 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26067 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26075 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26094 | 9 | — | 0390-exchange-rates.js |
| openRates | 26103 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26137 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26147 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26148 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26157 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26168 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26178 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26222 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26243 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26255 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26268 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26281 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26282 | 28 | — | 0400-history-search-selection.js |
| selKey | 26315 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26316 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26340 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26365 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26373 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26402 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26410 | 12 | — | 0400-history-search-selection.js |
| selMore | 26422 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26495 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26500 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26512 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26513 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26529 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26538 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26563 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26588 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26602 | 7 | — | 0410-memory-keys.js |
| showMemory | 26609 | 9 | — | 0410-memory-keys.js |
| memOp | 26624 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26641 | 3 | — | 0410-memory-keys.js |
| memAdd | 26644 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26703 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26708 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26725 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26735 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26741 | 5 | — | 0420-what-is-new.js |
| closeNews | 26748 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26749 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26800 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26823 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26824 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26827 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26838 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26840 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26869 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26879 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26884 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26893 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26943 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26945 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26961 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26970 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26979 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26997 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27019 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27037 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27046 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27063 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27066 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27072 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27081 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27091 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27102 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27126 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27147 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27148 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27162 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27168 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27174 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27189 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27293 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27300 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27328 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27334 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27343 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27350 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27357 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27359 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27365 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27370 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27375 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27376 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27377 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27386 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27391 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27402 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27409 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27433 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27436 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27453 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27484 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27491 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27494 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27497 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27501 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27512 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27531 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27750 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27768 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27770 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27778 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27781 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27790 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27797 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27804 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27832 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27833 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27837 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27849 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27863 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27925 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27958 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28046 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28059 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28092 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28156 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28158 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28196 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28203 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28205 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28206 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28208 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28212 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28222 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28227 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28240 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28244 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28245 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28249 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28308 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28318 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28328 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28426 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28500 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28549 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28623 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28663 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28669 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28727 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28734 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28736 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28756 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28757 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28758 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28760 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28763 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28764 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28810 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28825 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28829 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28835 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28841 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28887 | 1 | — | 0450-conversion.js |
| fuelFrom | 28888 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28891 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28910 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28912 | 5 | — | 0460-statistics-1.js |
| statNum | 28918 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28933 | 5 | — | 0460-statistics-1.js |
| statVal | 28942 | 4 | — | 0460-statistics-1.js |
| statPlain | 28954 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28965 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28977 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28989 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29002 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29009 | 4 | — | 0460-statistics-1.js |
| statMedian | 29019 | 1 | — | 0460-statistics-1.js |
| statSum | 29023 | 5 | — | 0460-statistics-1.js |
| statOne | 29029 | 17 | — | 0460-statistics-1.js |
| allSame | 29049 | 1 | — | 0460-statistics-1.js |
| statLine | 29052 | 17 | — | 0460-statistics-1.js |
| statR2 | 29071 | 10 | — | 0460-statistics-1.js |
| statModels | 29082 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29201 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29214 | 20 | — | 0460-statistics-1.js |
| slipKey | 29262 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29264 | 155 | — | 0460-statistics-1.js |
| importDecode | 29434 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29451 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29472 | 7 | — | 0460-statistics-1.js |
| importParse | 29480 | 33 | — | 0460-statistics-1.js |
| importFailText | 29513 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29524 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29539 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29614 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29638 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29644 | 2 | — | 0460-statistics-1.js |
| noteWord | 29648 | 1 | — | 0460-statistics-1.js |
| noteUses | 29650 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29664 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30338 | 9 | — | 0460-statistics-1.js |
| DISTS | 30348 | 7 | — | 0460-statistics-1.js |
| distCheck | 30357 | 7 | — | 0460-statistics-1.js |
| distPdf | 30365 | 14 | — | 0460-statistics-1.js |
| distMoments | 30400 | 7 | — | 0470-statistics-2.js |
| distRange | 30407 | 8 | — | 0470-statistics-2.js |
| distExpr | 30421 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30438 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30481 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30509 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30525 | 8 | — | 0470-statistics-2.js |
| tickNum | 30533 | 1 | — | 0470-statistics-2.js |
| binStep | 30537 | 10 | — | 0470-statistics-2.js |
| statPoly | 30548 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30569 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30571 | 1 | — | 0470-statistics-2.js |
| statsNow | 30577 | 1 | — | 0470-statistics-2.js |
| statsWith | 30584 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30596 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30619 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30633 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31371 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31758 | 1 | — | 0480-tools-1.js |
| toolMatches | 31759 | 6 | — | 0480-tools-1.js |
| toolTexts | 31770 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31783 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31792 | 4 | — | 0480-tools-1.js |
| toolMoment | 31801 | 1 | — | 0480-tools-1.js |
| toolCopy | 31802 | 1 | — | 0480-tools-1.js |
| toolKeep | 31803 | 1 | — | 0480-tools-1.js |
| toolMemo | 31805 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31806 | 1 | — | 0480-tools-1.js |
| itApi | 31807 | 8 | — | 0480-tools-1.js |
| loadCAD | 31816 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31822 | 4 | — | 0480-tools-1.js |
| cadApi | 31826 | 12 | — | 0480-tools-1.js |
| openCAD | 31838 | 4 | — | 0480-tools-1.js |
| pickCad | 31844 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31869 | 8 | — | 0480-tools-1.js |
| cadArrived | 31877 | 26 | — | 0480-tools-1.js |
| loadAR | 31904 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31907 | 4 | — | 0480-tools-1.js |
| arApi | 31913 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31920 | 3 | — | 0480-tools-1.js |
| loadTech | 31926 | 4 | — | 0480-tools-1.js |
| jsonOf | 31930 | 1 | — | 0480-tools-1.js |
| techApi | 31931 | 23 | — | 0480-tools-1.js |
| openTech | 31954 | 3 | — | 0480-tools-1.js |
| addToolLine | 31959 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31973 | 1 | — | 0480-tools-1.js |
| itKindOf | 31978 | 15 | — | 0480-tools-1.js |
| itWork | 31993 | 4 | — | 0480-tools-1.js |
| itPreview | 31998 | 8 | — | 0480-tools-1.js |
| itCommit | 32007 | 8 | — | 0480-tools-1.js |
| updateItBand | 32018 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32034 | 3 | — | 0480-tools-1.js |
| useTool | 32037 | 11 | — | 0480-tools-1.js |
| toolRow | 32048 | 5 | — | 0480-tools-1.js |
| openTools | 32053 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32119 | 2 | — | 0480-tools-1.js |
| PV | 32122 | 23 | — | 0480-tools-1.js |
| PHYS | 32147 | 144 | — | 0480-tools-1.js |
| sigDigits | 32292 | 8 | — | 0480-tools-1.js |
| sigRound | 32302 | 13 | — | 0480-tools-1.js |
| unitShow | 32316 | 1 | — | 0480-tools-1.js |
| supNum | 32317 | 1 | — | 0480-tools-1.js |
| unitDim | 32320 | 8 | — | 0480-tools-1.js |
| physValue | 32330 | 15 | — | 0480-tools-1.js |
| physParse | 32346 | 6 | — | 0480-tools-1.js |
| physSolve | 32353 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32394 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32595 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32596 | 1 | — | 0480-tools-1.js |
| prRng | 32599 | 5 | — | 0480-tools-1.js |
| prGcd | 32604 | 1 | — | 0480-tools-1.js |
| prQ | 32605 | 1 | — | 0480-tools-1.js |
| prQtext | 32606 | 1 | — | 0480-tools-1.js |
| prPoly | 32609 | 9 | — | 0480-tools-1.js |
| prMake | 32619 | 75 | — | 0480-tools-1.js |
| prSteps | 32695 | 1 | — | 0480-tools-1.js |
| prAsk | 32696 | 6 | — | 0480-tools-1.js |
| prAnswer | 32703 | 8 | — | 0480-tools-1.js |
| prParts | 32712 | 7 | — | 0480-tools-1.js |
| prJudge | 32720 | 23 | — | 0480-tools-1.js |
| prHint | 32744 | 11 | — | 0480-tools-1.js |
| prRedo | 32755 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32756 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32757 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32761 | 2 | — | 0480-tools-1.js |
| prIsIT | 32763 | 1 | — | 0480-tools-1.js |
| prSub | 32764 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32765 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32766 | 76 | — | 0480-tools-1.js |
| prAskIT | 32842 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32868 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32880 | 18 | — | 0480-tools-1.js |
| prHintIT | 32899 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32927 | 32 | — | 0480-tools-1.js |
| itGoName | 33075 | 6 | — | 0490-tools-2.js |
| itGo | 33081 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33086 | 23 | — | 0490-tools-2.js |
| openITIndex | 33109 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33123 | 13 | — | 0490-tools-2.js |
| prPrint | 33136 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33146 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33256 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33340 | 1 | — | 0490-tools-2.js |
| cardOf | 33349 | 1 | — | 0490-tools-2.js |
| levelName | 33350 | 1 | — | 0490-tools-2.js |
| openLearn | 33351 | 30 | — | 0490-tools-2.js |
| cardGraph | 33382 | 34 | — | 0490-tools-2.js |
| cardExample | 33420 | 18 | — | 0490-tools-2.js |
| cardSection | 33438 | 1 | — | 0490-tools-2.js |
| symLearned | 33455 | 1 | — | 0490-tools-2.js |
| symDictInto | 33456 | 26 | — | 0490-tools-2.js |
| symExample | 33486 | 7 | — | 0490-tools-2.js |
| symSlider | 33494 | 25 | — | 0490-tools-2.js |
| openSymCard | 33520 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33547 | 33 | — | 0490-tools-2.js |
| openCard | 33581 | 34 | — | 0490-tools-2.js |
| autoArgs | 33616 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33626 | 27 | — | 0490-tools-2.js |
| keyWhere | 33657 | 8 | — | 0490-tools-2.js |
| howShown | 33665 | 1 | — | 0490-tools-2.js |
| howGo | 33666 | 1 | — | 0490-tools-2.js |
| howRow | 33667 | 9 | — | 0490-tools-2.js |
| cardForLine | 33677 | 24 | — | 0490-tools-2.js |
| cardKeys | 33702 | 1 | — | 0490-tools-2.js |
| cardHow | 33707 | 7 | — | 0490-tools-2.js |
| lsE | 33715 | 1 | — | 0490-tools-2.js |
| lsS | 33716 | 1 | — | 0490-tools-2.js |
| ownText | 33718 | 1 | — | 0490-tools-2.js |
| lessonFill | 33729 | 10 | — | 0490-tools-2.js |
| prHow | 33741 | 1 | — | 0490-tools-2.js |
| unitSheet | 33744 | 10 | — | 0490-tools-2.js |
| newestLine | 33757 | 1 | — | 0490-tools-2.js |
| openToolId | 33758 | 1 | — | 0490-tools-2.js |
| open3dTry | 33759 | 7 | — | 0490-tools-2.js |
| needLine | 33766 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33767 | 36 | — | 0490-tools-2.js |
| openAppCard | 33803 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33822 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33827 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33835 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33847 | 8 | — | 0500-lists.js |
| openLists | 33855 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33865 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33932 | 2 | — | 0510-result-actions.js |
| copyActs | 33934 | 1 | — | 0510-result-actions.js |
| valueSheet | 33935 | 6 | — | 0510-result-actions.js |
| resultSheet | 33949 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33962 | 7 | — | 0510-result-actions.js |
| keepResult | 33976 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34149 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34354 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34391 | 11 | — | 0520-settings.js |
| fitBar | 34408 | 8 | — | 0520-settings.js |
| fitEntry | 34426 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34442 | 10 | — | 0520-settings.js |
| precisionSheet | 34453 | 14 | — | 0520-settings.js |
| cycle | 34467 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34493 | 5 | — | 0530-about.js |
| shareApp | 34499 | 6 | — | 0530-about.js |
| sendFeedback | 34507 | 9 | — | 0530-about.js |
| openAbout | 34516 | 51 | — | 0530-about.js |
| loadLicenses | 34568 | 10 | — | 0530-about.js |
| openLicenses | 34578 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34608 | 1 | — | 0540-pro.js |
| proPrompt | 34614 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34651 | 5 | — | 0540-pro.js |
| openTerms | 34659 | 1 | — | 0540-pro.js |
| cautionLine | 34665 | 4 | — | 0540-pro.js |
| joinSentences | 34670 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34675 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34687 | 1 | — | 0540-pro.js |
| PRO_LINE | 34689 | 24 | — | 0540-pro.js |
| PRO_INFO | 34714 | 32 | — | 0540-pro.js |
| proFeatures | 34750 | 7 | — | 0540-pro.js |
| proIco | 34780 | 6 | — | 0540-pro.js |
| freeFeatures | 34787 | 6 | — | 0540-pro.js |
| openPro | 34793 | 7 | — | 0540-pro.js |
| proStrip | 34804 | 18 | — | 0540-pro.js |
| fillPro | 34822 | 78 | — | 0540-pro.js |
| buyPro | 34900 | 4 | — | 0540-pro.js |
| restorePro | 34904 | 5 | — | 0540-pro.js |
| proChanged | 34910 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34926 | 30 | — | 0550-export.js |
| plainNumber | 34961 | 4 | — | 0550-export.js |
| clearHistImport | 34973 | 4 | histImport | 0550-export.js |
| importHistory | 34977 | 6 | histImport | 0550-export.js |
| csvContext | 34998 | 6 | — | 0550-export.js |
| readContext | 35004 | 13 | — | 0550-export.js |
| mapSnapshot | 35017 | 1 | — | 0550-export.js |
| fitFormOk | 35022 | 1 | — | 0550-export.js |
| histArith | 35023 | 1 | — | 0550-export.js |
| histValueOk | 35024 | 1 | — | 0550-export.js |
| saysExact | 35027 | 1 | — | 0550-export.js |
| keptValueOk | 35028 | 1 | — | 0550-export.js |
| histDec | 35036 | 1 | — | 0550-export.js |
| histKindCell | 35044 | 1 | — | 0550-export.js |
| histValueCell | 35051 | 1 | — | 0550-export.js |
| histSolFits | 35054 | 9 | — | 0550-export.js |
| histValueFits | 35066 | 21 | — | 0550-export.js |
| histToolFromFile | 35091 | 15 | — | 0550-export.js |
| withZeros | 35108 | 1 | — | 0550-export.js |
| histKeyExpr | 35109 | 1 | — | 0550-export.js |
| histFromComma | 35111 | 7 | — | 0550-export.js |
| histFromFile | 35122 | 6 | — | 0550-export.js |
| histExprFromFile | 35131 | 4 | — | 0550-export.js |
| histMinute | 35137 | 1 | — | 0550-export.js |
| histFileSame | 35150 | 23 | — | 0550-export.js |
| histAnswerKey | 35176 | 6 | — | 0550-export.js |
| histSameLine | 35185 | 2 | — | 0550-export.js |
| renumberRead | 35191 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35206 | 6 | — | 0550-export.js |
| parseHistoryFile | 35213 | 91 | — | 0550-export.js |
| histCsvKey | 35329 | 1 | — | 0550-export.js |
| readHistoryFile | 35338 | 85 | histPinned | 0550-export.js |
| historyFileText | 35427 | 1 | — | 0550-export.js |
| exportHistory | 35430 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35461 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35466 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35474 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35484 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35490 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35499 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35517 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35547 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35570 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35577 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35612 | 7 | — | 0570-back-pause.js |
| resetKeys | 35623 | 5 | — | 0570-back-pause.js |
| resetSheet | 35628 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35653 | 12 | — | 0570-back-pause.js |
| undoReady | 35667 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35671 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35673 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35676 | 7 | — | 0570-back-pause.js |
| resetAll | 35683 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35713 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35722 | 23 | — | 0570-back-pause.js |
| defsOf | 35745 | 1 | — | 0570-back-pause.js |
| namesGone | 35747 | 10 | — | 0570-back-pause.js |
| putBackLater | 35760 | 7 | — | 0570-back-pause.js |
| lostSheet | 35769 | 10 | — | 0570-back-pause.js |
| resetUndo | 35779 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35840 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35849 | 4 | — | 0570-back-pause.js |
| plainObj | 35853 | 1 | — | 0570-back-pause.js |
| keptInner | 35855 | 1 | — | 0570-back-pause.js |
| nameOk | 35857 | 1 | — | 0570-back-pause.js |
| textOk | 35858 | 1 | — | 0570-back-pause.js |
| defVarOk | 35859 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35860 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35863 | 2 | — | 0570-back-pause.js |
| backupValue | 35866 | 57 | — | 0570-back-pause.js |
| backupCheck | 35926 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35975 | 4 | — | 0570-back-pause.js |
| utf8Size | 36000 | 10 | — | 0570-back-pause.js |
| megabytes | 36010 | 1 | — | 0570-back-pause.js |
| groupedInt | 36011 | 1 | — | 0570-back-pause.js |
| backupOver | 36013 | 35 | — | 0570-back-pause.js |
| backupData | 36049 | 24 | — | 0570-back-pause.js |
| backupExport | 36073 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36110 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36124 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36142 | 13 | — | 0570-back-pause.js |
| backupArrived | 36156 | 7 | — | 0570-back-pause.js |
| backupSheet | 36164 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36194 | 1 | — | 0570-back-pause.js |
| defineEach | 36196 | 12 | — | 0570-back-pause.js |
| backupApply | 36208 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36259 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36260 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36293 | 3 | — | 0580-boot.js |
| activeSkin | 36296 | 1 | — | 0580-boot.js |
| skinFace | 36298 | 6 | — | 0580-boot.js |
| openSettingAt | 36305 | 8 | — | 0580-boot.js |
| openThemes | 36314 | 5 | — | 0580-boot.js |
| closeSkinTip | 36324 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36325 | 21 | skinTip | 0580-boot.js |
| tellBars | 36349 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36359 | 7 | — | 0580-boot.js |
| addKeyHint | 36367 | 4 | — | 0580-boot.js |
| syncKeyHints | 36371 | 6 | — | 0580-boot.js |
| fitKeyHints | 36379 | 13 | — | 0580-boot.js |
| applyTheme | 36393 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36424 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36448 | 20 | — | 0580-boot.js |
| chooseLanguage | 36471 | 5 | — | 0580-boot.js |
| langAutoLabel | 36477 | 5 | — | 0580-boot.js |
| langAutoNote | 36482 | 1 | — | 0580-boot.js |
| setLanguage | 36483 | 25 | — | 0580-boot.js |
| boot | 36532 | 28 | — | 0580-boot.js |
| startupMark | 36565 | 8 | — | 0580-boot.js |
| startEngine | 36573 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
