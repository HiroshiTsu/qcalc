# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,593、ページの関数の一番上の関数 1,618、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22739 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30596 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29630 | 666 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24126 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5030 | 261 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22483 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25562 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27506 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13364 | 207 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34112 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16293 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 24778 | 197 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21569 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32357 | 193 | tools | 0480-tools-1.js |
| openWhole | 8761 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18887 | 183 | 3D plot | 0290-3d-plot-1.js |
| openConverter | 31334 | 181 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| surfacePaint | 20562 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19653 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16516 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21361 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29230 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11103 | 152 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| PHYS | 32110 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17079 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 25902 | 143 | user definitions | 0380-user-definitions.js |
| buildRevolution | 16038 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4509 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 15791 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14066 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11264 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1722 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2714 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27740 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1589 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10491 | 35 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1729 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2219 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2455 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26072 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7890 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2679 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26200 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29503 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1726 | 47 | 2 | keepLine, releaseKept |
| histSel | 1704 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1731 | 7 | 2 | liveCell, liveCellOff |
| page | 2013 | 7 | 2 | setPage, settingsChanged |
| sugData | 12184 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1706 | 5 | 2 | memAdd, memOp |
| backupTip | 36221 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1704 | 4 | 2 | closeNews, showNews |
| fromBand | 1732 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 4999 | 4 | 2 | commit, commitWork |
| ansLater | 558 | 3 | 2 | ansAgain, ansBack |
| committing | 4999 | 3 | 2 | commit, commitWork |
| skinTip | 36286 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1704 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1731 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1802 | 2 | 2 | autoFold, foldKeys |
| refitT | 776 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 857 | 1 | 2 | openSettings, saveSettings |
| livePending | 1730 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4999 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11641 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12184 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34933 | 1 | 2 | clearHistImport, importHistory |
| S | 825 | 81 | 1 | openSettings |
| NF | 896 | 44 | 1 | applyNumFmt |
| commaMode | 896 | 34 | 1 | applyNumFmt |
| engineReady | 3286 | 11 | 1 | startEngine |
| ansNos | 1606 | 9 | 1 | setAnsNos |
| PRO | 1155 | 6 | 1 | proChanged |
| keysFolded | 2263 | 6 | 1 | foldKeys |
| dualKeys | 2219 | 5 | 1 | applyDualKeys |
| histTouching | 1745 | 4 | 1 | histTouchEnd |
| rpnKeys | 2172 | 4 | 1 | buildKeypad |
| digitsSeen | 26944 | 4 | 1 | digitsMark |
| histReveal | 1735 | 3 | 1 | revealHistLine |
| pinch | 1862 | 3 | 1 | bindPinch |
| engineName | 34446 | 3 | 1 | startEngine |
| toastTimer | 348 | 2 | 1 | toast |
| ansFromPage | 568 | 2 | 1 | setAnsFromPage |
| liveRes | 1730 | 2 | 1 | showPreview |
| progEl | 2391 | 2 | 1 | progBand |
| previewTimer | 3286 | 2 | 1 | exprChanged |
| busyTimer | 4999 | 2 | 1 | commitWork |
| flashTimer | 5312 | 2 | 1 | flashRecorded |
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
| normalizeJa | 3243 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3259 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3270 | 6 | — | 0090-elements-2.js |
| normalizeField | 3276 | 7 | — | 0090-elements-2.js |
| noteField | 3293 | 9 | — | 0090-elements-2.js |
| stepField | 3302 | 13 | — | 0090-elements-2.js |
| syncTyping | 3317 | 1 | — | 0090-elements-2.js |
| exprChanged | 3318 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3339 | 1 | — | 0090-elements-2.js |
| asRead | 3340 | 1 | — | 0090-elements-2.js |
| treeProblem | 3342 | 16 | — | 0090-elements-2.js |
| isOpen | 3359 | 1 | — | 0090-elements-2.js |
| updateMathView | 3363 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3393 | 8 | — | 0090-elements-2.js |
| mathMarks | 3404 | 9 | — | 0090-elements-2.js |
| naturalSource | 3416 | 8 | — | 0090-elements-2.js |
| revealAt | 3424 | 10 | — | 0090-elements-2.js |
| revealIn | 3435 | 5 | — | 0090-elements-2.js |
| inputNotes | 3472 | 74 | — | 0090-elements-2.js |
| withNotes | 3548 | 10 | — | 0090-elements-2.js |
| previewFor | 3560 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3585 | 9 | — | 0090-elements-2.js |
| previewRefs | 3597 | 9 | — | 0090-elements-2.js |
| runPreview | 3606 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3643 | 16 | — | 0090-elements-2.js |
| shownText | 3660 | 6 | — | 0090-elements-2.js |
| displayResult | 3666 | 6 | — | 0090-elements-2.js |
| copyResultText | 3674 | 5 | — | 0090-elements-2.js |
| latexOf | 3682 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3716 | 20 | — | 0090-elements-2.js |
| ungroupText | 3738 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3744 | 4 | — | 0090-elements-2.js |
| resultText | 3748 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3759 | 40 | — | 0090-elements-2.js |
| supText | 3812 | 1 | — | 0090-elements-2.js |
| topApprox | 3814 | 13 | — | 0090-elements-2.js |
| resultLines | 3828 | 7 | — | 0090-elements-2.js |
| hasUnits | 3836 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3842 | 7 | — | 0090-elements-2.js |
| numberNodes | 3852 | 41 | — | 0090-elements-2.js |
| plainInto | 3894 | 14 | — | 0090-elements-2.js |
| groupText | 3914 | 14 | — | 0090-elements-2.js |
| mathWords | 3932 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3996 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4027 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4064 | 7 | — | 0090-elements-2.js |
| showResult | 4071 | 20 | — | 0090-elements-2.js |
| showReply | 4091 | 1 | — | 0090-elements-2.js |
| fitLines | 4094 | 33 | — | 0090-elements-2.js |
| isMathWord | 4130 | 1 | — | 0090-elements-2.js |
| mathResult | 4133 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4273 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4274 | 6 | — | 0090-elements-2.js |
| localMessage | 4280 | 13 | — | 0090-elements-2.js |
| sayable | 4301 | 1 | — | 0090-elements-2.js |
| POLE | 4302 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4303 | 1 | — | 0090-elements-2.js |
| typedCall | 4305 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4309 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4320 | 1 | — | 0100-giac-1.js |
| casKind | 4324 | 4 | — | 0100-giac-1.js |
| lateReply | 4328 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4330 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4341 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4342 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4352 | 7 | — | 0100-giac-1.js |
| casHint | 4360 | 13 | — | 0100-giac-1.js |
| casLoad | 4376 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4380 | 9 | — | 0100-giac-1.js |
| casFailText | 4391 | 1 | — | 0100-giac-1.js |
| casPlain | 4398 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4399 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4404 | 6 | — | 0100-giac-1.js |
| casChecks | 4413 | 1 | — | 0100-giac-1.js |
| casSame | 4414 | 1 | — | 0100-giac-1.js |
| casClose | 4414 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4415 | 1 | — | 0100-giac-1.js |
| casCheck | 4415 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4422 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4452 | 21 | — | 0100-giac-1.js |
| casAngled | 4478 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4484 | 12 | — | 0100-giac-1.js |
| casSigned | 4499 | 9 | — | 0100-giac-1.js |
| casTry | 4509 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4655 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4678 | 64 | — | 0100-giac-1.js |
| whyNone | 4743 | 6 | — | 0100-giac-1.js |
| topArgs | 4750 | 10 | — | 0100-giac-1.js |
| orderNote | 4762 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4765 | 1 | — | 0100-giac-1.js |
| engineForm | 4766 | 1 | — | 0100-giac-1.js |
| exactAgain | 4777 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4788 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4826 | 15 | — | 0100-giac-1.js |
| quantityName | 4841 | 1 | — | 0100-giac-1.js |
| dimText | 4843 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4855 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4860 | 25 | — | 0100-giac-1.js |
| showPreview | 4893 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4905 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4906 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4907 | 36 | — | 0100-giac-1.js |
| inchHint | 4946 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4957 | 1 | — | 0100-giac-1.js |
| symbolNote | 4960 | 20 | — | 0100-giac-1.js |
| inchNote | 4980 | 11 | — | 0100-giac-1.js |
| cutMessage | 4992 | 6 | — | 0100-giac-1.js |
| commit | 5011 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5027 | 3 | — | 0100-giac-1.js |
| commitWork | 5030 | 261 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5306 | 1 | — | 0100-giac-1.js |
| keptStale | 5307 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5309 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5313 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5320 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5366 | 19 | — | 0100-giac-1.js |
| releaseKept | 5387 | 31 | kept | 0100-giac-1.js |
| keptCut | 5424 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5475 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5499 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5509 | 16 | — | 0100-giac-1.js |
| definitionMade | 5525 | 24 | — | 0100-giac-1.js |
| setInput | 5549 | 11 | — | 0100-giac-1.js |
| hasAns | 5566 | 1 | — | 0110-giac-2.js |
| ansResolved | 5567 | 14 | — | 0110-giac-2.js |
| ansAgain | 5586 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5610 | 7 | — | 0110-giac-2.js |
| announce | 5642 | 7 | — | 0110-giac-2.js |
| formBoxes | 5675 | 1 | — | 0110-giac-2.js |
| cfRow | 5677 | 1 | — | 0110-giac-2.js |
| cfCol | 5678 | 1 | — | 0110-giac-2.js |
| cfOp | 5679 | 1 | — | 0110-giac-2.js |
| cfBig | 5680 | 1 | — | 0110-giac-2.js |
| cfT | 5681 | 1 | — | 0110-giac-2.js |
| cfLbl | 5682 | 1 | — | 0110-giac-2.js |
| textWidth | 5782 | 1 | — | 0110-giac-2.js |
| cfTeX | 5784 | 1 | — | 0110-giac-2.js |
| renderTeX | 5785 | 4 | — | 0110-giac-2.js |
| scanBox | 5793 | 11 | — | 0110-giac-2.js |
| boxText | 5805 | 5 | — | 0110-giac-2.js |
| isName | 5810 | 1 | — | 0110-giac-2.js |
| asUnknown | 5813 | 5 | — | 0110-giac-2.js |
| formUnknown | 5821 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5823 | 9 | — | 0110-giac-2.js |
| formVar | 5833 | 5 | — | 0110-giac-2.js |
| formValue | 5838 | 10 | — | 0110-giac-2.js |
| eqNames | 5849 | 4 | — | 0110-giac-2.js |
| countEq | 5853 | 1 | — | 0110-giac-2.js |
| formProblems | 5855 | 36 | — | 0110-giac-2.js |
| formMissing | 5892 | 9 | — | 0110-giac-2.js |
| openForm | 5902 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6025 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6087 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6111 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6161 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6165 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6200 | 7 | — | 0110-giac-2.js |
| showCellPos | 6207 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6212 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6240 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6250 | 1 | — | 0110-giac-2.js |
| buildEquations | 6251 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6285 | 2 | — | 0110-giac-2.js |
| removeEquation | 6287 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6298 | 6 | — | 0110-giac-2.js |
| eqSide | 6305 | 5 | — | 0110-giac-2.js |
| solveExpr | 6310 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6324 | 4 | — | 0110-giac-2.js |
| closeForm | 6328 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6340 | 4 | — | 0110-giac-2.js |
| focusBox | 6347 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6356 | 11 | — | 0110-giac-2.js |
| formEnter | 6370 | 17 | — | 0110-giac-2.js |
| formChanged | 6387 | 68 | — | 0110-giac-2.js |
| revealResult | 6459 | 14 | — | 0110-giac-2.js |
| formInsert | 6474 | 17 | — | 0110-giac-2.js |
| formCalculate | 6491 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6524 | 8 | — | 0110-giac-2.js |
| formRestore | 6532 | 8 | — | 0110-giac-2.js |
| formRemember | 6541 | 19 | — | 0110-giac-2.js |
| keepDraft | 6563 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6568 | 5 | — | 0110-giac-2.js |
| formStep | 6574 | 14 | — | 0110-giac-2.js |
| formClear | 6588 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6599 | 23 | — | 0110-giac-2.js |
| matrixCells | 6623 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6633 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6646 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6663 | 11 | — | 0110-giac-2.js |
| pasteValue | 6676 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6684 | 10 | — | 0110-giac-2.js |
| pastedValues | 6695 | 12 | — | 0110-giac-2.js |
| pasteText | 6709 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6715 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6782 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6791 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6820 | 27 | — | 0110-giac-2.js |
| parseBlock | 6847 | 17 | — | 0110-giac-2.js |
| formPaste | 6864 | 42 | — | 0110-giac-2.js |
| splitTop | 6908 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6919 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6962 | 9 | — | 0110-giac-2.js |
| hasX | 6977 | 1 | — | 0110-giac-2.js |
| r6 | 6978 | 1 | — | 0110-giac-2.js |
| eqVars | 6979 | 4 | — | 0110-giac-2.js |
| formGraphable | 6983 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7003 | 12 | — | 0110-giac-2.js |
| around | 7015 | 1 | — | 0110-giac-2.js |
| pairText | 7016 | 1 | — | 0110-giac-2.js |
| formGraph | 7017 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7101 | 11 | — | 0120-giac-3.js |
| plotSystem | 7113 | 15 | — | 0120-giac-3.js |
| matrixRows | 7139 | 15 | — | 0120-giac-3.js |
| graphRoute | 7154 | 39 | — | 0120-giac-3.js |
| graphOf | 7193 | 23 | — | 0120-giac-3.js |
| graphLabel | 7217 | 2 | — | 0120-giac-3.js |
| plottable | 7224 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7233 | 1 | — | 0120-giac-3.js |
| beforeClose | 7235 | 4 | — | 0120-giac-3.js |
| selectBox | 7241 | 17 | — | 0120-giac-3.js |
| firstPart | 7260 | 1 | — | 0120-giac-3.js |
| referenceParts | 7274 | 1 | — | 0120-giac-3.js |
| referenceText | 7275 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7276 | 1 | — | 0120-giac-3.js |
| lineRefs | 7278 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7279 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7306 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7308 | 20 | — | 0120-giac-3.js |
| putAns | 7331 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7342 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7344 | 1 | — | 0120-giac-3.js |
| rowValue | 7375 | 8 | — | 0120-giac-3.js |
| insertText | 7386 | 1 | — | 0120-giac-3.js |
| wrapValue | 7387 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7390 | 7 | — | 0120-giac-3.js |
| roundHowText | 7398 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7404 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7410 | 1 | — | 0120-giac-3.js |
| sureZeros | 7415 | 5 | — | 0120-giac-3.js |
| farFrom | 7421 | 8 | — | 0120-giac-3.js |
| halfUlp | 7430 | 1 | — | 0120-giac-3.js |
| keptValue | 7438 | 7 | — | 0120-giac-3.js |
| applyUnc | 7447 | 1 | — | 0120-giac-3.js |
| settlePM | 7452 | 1 | — | 0120-giac-3.js |
| settleUnc | 7457 | 22 | — | 0120-giac-3.js |
| pmRight | 7496 | 1 | — | 0120-giac-3.js |
| lossKind | 7497 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7512 | 1 | — | 0120-giac-3.js |
| lossFound | 7515 | 18 | — | 0120-giac-3.js |
| settleLoss | 7535 | 34 | — | 0120-giac-3.js |
| lossPreview | 7571 | 6 | — | 0120-giac-3.js |
| decParts | 7579 | 1 | — | 0120-giac-3.js |
| sigDigits | 7581 | 1 | — | 0120-giac-3.js |
| roundSig | 7583 | 1 | — | 0120-giac-3.js |
| decAgree | 7585 | 1 | — | 0120-giac-3.js |
| curPrecision | 7587 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7591 | 1 | — | 0120-giac-3.js |
| ansBack | 7607 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7625 | 1 | — | 0120-giac-3.js |
| bigGet | 7631 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7634 | 1 | — | 0120-giac-3.js |
| bigTried | 7635 | 1 | — | 0120-giac-3.js |
| hpGet | 7636 | 1 | — | 0120-giac-3.js |
| selUnc | 7640 | 5 | — | 0120-giac-3.js |
| lineUsable | 7646 | 1 | — | 0120-giac-3.js |
| refApprox | 7648 | 6 | — | 0120-giac-3.js |
| refineRefs | 7658 | 36 | — | 0120-giac-3.js |
| askExact | 7700 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7708 | 10 | — | 0120-giac-3.js |
| knowSure | 7720 | 26 | — | 0120-giac-3.js |
| sureRefs | 7747 | 1 | — | 0120-giac-3.js |
| lineAgain | 7753 | 1 | — | 0120-giac-3.js |
| ungrouped | 7754 | 1 | — | 0120-giac-3.js |
| bigExact | 7755 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7796 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7808 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7814 | 4 | — | 0120-giac-3.js |
| insertResult | 7819 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7857 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7866 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7868 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7874 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7875 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7883 | 1 | — | 0120-giac-3.js |
| renderHistory | 7891 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7930 | 4 | — | 0120-giac-3.js |
| drawOlder | 7934 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7949 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7953 | 12 | — | 0120-giac-3.js |
| historyItem | 7966 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8029 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8055 | 16 | — | 0120-giac-3.js |
| oneItems | 8077 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8078 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8079 | 11 | — | 0120-giac-3.js |
| oneLines | 8090 | 14 | — | 0120-giac-3.js |
| edgeFade | 8106 | 6 | — | 0120-giac-3.js |
| fadeSel | 8116 | 1 | — | 0120-giac-3.js |
| fadesIn | 8117 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8130 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8139 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8165 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8216 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8217 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8225 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8259 | 93 | — | 0120-giac-3.js |
| functionOfX | 8355 | 8 | — | 0120-giac-3.js |
| outerParens | 8364 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8383 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8442 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8452 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8462 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8475 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8479 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8491 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8493 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8506 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8509 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8529 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8535 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8536 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8543 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8573 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8574 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8578 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8596 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8714 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8761 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8947 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9009 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9041 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9062 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10176 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10190 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10199 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10200 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10217 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10221 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10222 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10234 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10244 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10306 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10346 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10475 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10517 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10524 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10525 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10537 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10538 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10539 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10540 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10546 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10572 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10580 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10646 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10688 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10697 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10706 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10715 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10725 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10739 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10755 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10760 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10772 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10773 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10775 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10778 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10784 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10797 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10798 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10800 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 10807 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 10825 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10836 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 10841 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 10855 | 11 | — | 0150-a-line-of-the.js |
| memValue | 10870 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 10884 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10885 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 10934 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10936 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10979 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10997 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11005 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11026 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11027 | 12 | — | 0150-a-line-of-the.js |
| redrawEntries | 11039 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11055 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11089 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11103 | 152 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11256 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11265 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11283 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11292 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11313 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11319 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11340 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11346 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11356 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11371 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11403 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11408 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11447 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11476 | 17 | — | 0150-a-line-of-the.js |
| panel | 11495 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11540 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11613 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11621 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11642 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11647 | 14 | — | 0160-examples.js |
| runStarter | 11661 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11671 | 1 | — | 0160-examples.js |
| useExample | 11813 | 5 | — | 0160-examples.js |
| openExamples | 11818 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11852 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11887 | 7 | — | 0170-catalogs.js |
| catName | 11931 | 1 | — | 0170-catalogs.js |
| openCatalog | 12050 | 73 | — | 0170-catalogs.js |
| catalogRow | 12123 | 32 | — | 0170-catalogs.js |
| functionTemplate | 12157 | 11 | — | 0170-catalogs.js |
| useItem | 12168 | 5 | — | 0170-catalogs.js |
| unitText | 12210 | 5 | — | 0170-catalogs.js |
| loadSugData | 12215 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12222 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12250 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12266 | 15 | — | 0170-catalogs.js |
| unitsIn | 12283 | 14 | — | 0170-catalogs.js |
| unitNote | 12297 | 1 | — | 0170-catalogs.js |
| conversionChips | 12332 | 13 | — | 0170-catalogs.js |
| nameChips | 12347 | 40 | — | 0170-catalogs.js |
| unitCategory | 12388 | 4 | — | 0170-catalogs.js |
| showSuggest | 12392 | 11 | — | 0170-catalogs.js |
| applySuggest | 12404 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12425 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12467 | 62 | — | 0170-catalogs.js |
| argContext | 12534 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12552 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12588 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12616 | 1 | — | 0180-plot.js |
| topParts | 12618 | 12 | — | 0180-plot.js |
| topEquals | 12631 | 9 | — | 0180-plot.js |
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
| withSliders | 12911 | 7 | — | 0190-sliders.js |
| sliderOf | 12921 | 9 | — | 0190-sliders.js |
| sliderSet | 12930 | 5 | — | 0190-sliders.js |
| sliderValues | 12935 | 5 | — | 0190-sliders.js |
| sliderShown | 12940 | 1 | — | 0190-sliders.js |
| sliderBox | 12943 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13071 | 22 | — | 0190-sliders.js |
| sliderGif | 13095 | 39 | — | 0190-sliders.js |
| frameWithBand | 13135 | 12 | — | 0190-sliders.js |
| closedCurve | 13149 | 6 | — | 0190-sliders.js |
| selfCrossings | 13161 | 35 | — | 0190-sliders.js |
| crossesItself | 13196 | 38 | — | 0190-sliders.js |
| overlapShare | 13237 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13273 | 1 | — | 0190-sliders.js |
| curveValue | 13274 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13290 | 23 | — | 0190-sliders.js |
| computeCurves | 13313 | 12 | — | 0190-sliders.js |
| curvesBox | 13326 | 8 | — | 0190-sliders.js |
| drawCurves | 13334 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13354 | 10 | — | 0190-sliders.js |
| openPlot | 13364 | 207 | — | 0190-sliders.js |
| openPlotWith | 13579 | 30 | — | 0190-sliders.js |
| askEngine | 13614 | 4 | — | 0190-sliders.js |
| askNumber | 13623 | 4 | — | 0190-sliders.js |
| askText | 13629 | 1 | — | 0190-sliders.js |
| withoutC | 13633 | 8 | — | 0190-sliders.js |
| applyPending | 13642 | 45 | — | 0190-sliders.js |
| compute | 13687 | 98 | — | 0190-sliders.js |
| autoView | 13785 | 50 | — | 0190-sliders.js |
| ctlRoom | 13836 | 4 | — | 0190-sliders.js |
| withoutRoom | 13841 | 5 | — | 0190-sliders.js |
| gifRoom | 13847 | 5 | — | 0190-sliders.js |
| niceStep | 13852 | 6 | — | 0190-sliders.js |
| engineNum | 13859 | 3 | — | 0190-sliders.js |
| fmt | 13863 | 7 | — | 0190-sliders.js |
| gridValues | 13872 | 8 | — | 0190-sliders.js |
| viewOk | 13881 | 4 | — | 0190-sliders.js |
| draw | 13885 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13996 | 27 | — | 0190-sliders.js |
| shortValue | 14025 | 10 | — | 0190-sliders.js |
| zoom | 14035 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14066 | 134 | — | 0190-sliders.js |
| showPoint | 14200 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14226 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14274 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14275 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14280 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14296 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14300 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14301 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14316 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14345 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14355 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14376 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14432 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14435 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14439 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14450 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14461 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14471 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14497 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14513 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14534 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14541 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14548 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14567 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14585 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14587 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14600 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14629 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14634 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14647 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14655 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14657 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14677 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14700 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14706 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14713 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14732 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14763 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14775 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14788 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14790 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14795 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14801 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14802 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14804 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14805 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14812 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 14823 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 14851 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14919 | 62 | — | 0230-area.js |
| syncAreaBox | 14982 | 8 | — | 0230-area.js |
| setAreaOpen | 14992 | 11 | — | 0230-area.js |
| revToggled | 15005 | 11 | — | 0230-area.js |
| revFailed | 15024 | 6 | — | 0230-area.js |
| revLit | 15030 | 1 | — | 0230-area.js |
| revTo3d | 15031 | 25 | — | 0230-area.js |
| revHint | 15058 | 13 | — | 0230-area.js |
| revReady | 15073 | 7 | — | 0230-area.js |
| buildShapes | 15084 | 27 | — | 0230-area.js |
| buildShapes2d | 15111 | 1 | — | 0230-area.js |
| drawShape2d | 15114 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15126 | 23 | — | 0230-area.js |
| areaG | 15149 | 1 | — | 0230-area.js |
| areaTyped | 15153 | 1 | — | 0230-area.js |
| areaPairChanged | 15154 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15226 | 16 | — | 0230-area.js |
| findCrossings | 15246 | 35 | — | 0230-area.js |
| crossingsOver | 15284 | 12 | — | 0230-area.js |
| niceNumber | 15298 | 14 | — | 0230-area.js |
| short | 15312 | 1 | — | 0230-area.js |
| numberPart | 15314 | 4 | — | 0230-area.js |
| splitRoots | 15319 | 8 | — | 0230-area.js |
| computeArea | 15330 | 11 | — | 0230-area.js |
| areaNotDrawn | 15342 | 10 | — | 0230-area.js |
| areaKey | 15353 | 4 | — | 0230-area.js |
| showAreaMode | 15357 | 7 | — | 0230-area.js |
| setAreaMode | 15364 | 11 | — | 0230-area.js |
| revealArea | 15376 | 9 | — | 0230-area.js |
| computeAreaOnly | 15386 | 75 | — | 0230-area.js |
| seriesY | 15463 | 11 | — | 0230-area.js |
| drawArea | 15474 | 88 | — | 0230-area.js |
| fmtK | 15563 | 5 | — | 0230-area.js |
| revState | 15569 | 4 | — | 0230-area.js |
| revUndoable | 15573 | 12 | — | 0230-area.js |
| revRestore | 15585 | 7 | — | 0230-area.js |
| revOpen | 15593 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15612 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15613 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15615 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15620 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15632 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15635 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15650 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15684 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15691 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15699 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15720 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15730 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15734 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15789 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15791 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15929 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15956 | 79 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16038 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16182 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16214 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16227 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16243 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16244 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16246 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16258 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16271 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16278 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16282 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16293 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16499 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16516 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16681 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16699 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16702 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16726 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16746 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16753 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16778 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16791 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16857 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16970 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17005 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17018 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17048 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17070 | 1 | — | 0260-volume.js |
| shapeTo3d | 17072 | 7 | — | 0260-volume.js |
| buildVolume3d | 17079 | 143 | — | 0260-volume.js |
| volumeAuto | 17224 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17236 | 6 | — | 0260-volume.js |
| drawSphere | 17244 | 26 | — | 0260-volume.js |
| clearVolume | 17271 | 8 | — | 0260-volume.js |
| setVolumeShade | 17281 | 15 | — | 0260-volume.js |
| solidNow | 17304 | 7 | — | 0260-volume.js |
| showSolidValues | 17311 | 17 | — | 0260-volume.js |
| solidRefresh | 17329 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17334 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17341 | 30 | — | 0260-volume.js |
| volumeSetup | 17372 | 10 | — | 0260-volume.js |
| realRegion | 17392 | 10 | — | 0260-volume.js |
| findRealRegion | 17402 | 58 | — | 0260-volume.js |
| signChanges | 17461 | 9 | — | 0260-volume.js |
| polar | 17470 | 1 | — | 0260-volume.js |
| regionExpr | 17473 | 6 | — | 0260-volume.js |
| regionNumeric | 17481 | 10 | — | 0260-volume.js |
| regionDigits | 17492 | 1 | — | 0260-volume.js |
| regionExact | 17498 | 1 | — | 0260-volume.js |
| regionIntegral | 17501 | 9 | — | 0260-volume.js |
| aboutValue | 17511 | 1 | — | 0260-volume.js |
| computeVolume | 17514 | 32 | — | 0260-volume.js |
| encOffer | 17549 | 9 | — | 0260-volume.js |
| computeSurface | 17560 | 64 | — | 0260-volume.js |
| encD | 17647 | 1 | — | 0260-volume.js |
| encGrid | 17649 | 5 | — | 0260-volume.js |
| encParts | 17655 | 22 | — | 0260-volume.js |
| encEdge | 17679 | 14 | — | 0260-volume.js |
| nearSimples | 17694 | 12 | — | 0260-volume.js |
| nearSimple | 17706 | 1 | — | 0260-volume.js |
| shiftSq | 17708 | 1 | — | 0260-volume.js |
| encValues | 17710 | 1 | — | 0260-volume.js |
| encRound | 17712 | 39 | — | 0260-volume.js |
| encRect | 17753 | 33 | — | 0260-volume.js |
| encSum | 17788 | 28 | — | 0260-volume.js |
| encNumeric | 17818 | 6 | — | 0260-volume.js |
| encText | 17825 | 12 | — | 0260-volume.js |
| encExpr | 17839 | 13 | — | 0260-volume.js |
| encIntegral | 17854 | 20 | — | 0260-volume.js |
| encRegion | 17877 | 34 | — | 0260-volume.js |
| computeEnclosed | 17912 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18002 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18003 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18016 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18028 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18049 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18051 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18151 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18224 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18241 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18241 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18243 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18250 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18265 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18273 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18279 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18313 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18323 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18335 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18419 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18425 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18434 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18506 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18508 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18517 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18542 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18573 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18639 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18659 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18672 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18683 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18684 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18690 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18740 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18741 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18747 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18771 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18780 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18811 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18818 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18821 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18828 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18846 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18850 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 18874 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18881 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18886 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18887 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19071 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19084 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19134 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19142 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19158 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19192 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19210 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19211 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19218 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19224 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19236 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19241 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19256 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19275 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19296 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19346 | 10 | — | 0290-3d-plot-1.js |
| labText | 19357 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19360 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19361 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19372 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19387 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19392 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19411 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19426 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19455 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19457 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19459 | 1 | — | 0290-3d-plot-1.js |
| digits | 19461 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19471 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19475 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19482 | 29 | — | 0290-3d-plot-1.js |
| digText | 19512 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19521 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19523 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19525 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19529 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19541 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19621 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19630 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19646 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19653 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 19826 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19853 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19882 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19903 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19915 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19928 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19941 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 19999 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20002 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20031 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20109 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20140 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20181 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20226 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20233 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20239 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20248 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20253 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20259 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20260 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20261 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20265 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20266 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20267 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20275 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20327 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20351 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20408 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20438 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20469 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20493 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20500 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20555 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20562 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20773 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20792 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20835 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20838 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20839 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20841 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20845 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20851 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20966 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21015 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21035 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21170 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21183 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21240 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21361 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21526 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21569 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21769 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21790 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21792 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21803 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21822 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21853 | 1 | — | 0310-3d-plot-3.js |
| pp | 21855 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21858 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21865 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21875 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21882 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21920 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21960 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21968 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21975 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22005 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22007 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22014 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22031 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22045 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22120 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22235 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22305 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22334 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22387 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22412 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22471 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22483 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22735 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22739 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23522 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23535 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23556 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23587 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23807 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23808 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23810 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23819 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23820 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23822 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23825 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23826 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23832 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23843 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23844 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23857 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23890 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 23904 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23924 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23947 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23971 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23992 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24007 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24027 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24053 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24063 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24087 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24100 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24126 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24663 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24669 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24671 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24690 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24748 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24752 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24758 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24766 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24778 | 197 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24982 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24985 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24988 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24989 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24990 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25016 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25023 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25035 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25044 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25064 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25087 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25093 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25097 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25116 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25154 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25198 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25232 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25234 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25235 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25241 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25243 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25255 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25268 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25280 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25291 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25310 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25323 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25345 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25352 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25364 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25369 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25414 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25442 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25457 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25494 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25562 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 25782 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25807 | 14 | — | 0380-user-definitions.js |
| noteNames | 25822 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25838 | 27 | — | 0380-user-definitions.js |
| renameDef | 25869 | 9 | — | 0380-user-definitions.js |
| defsNow | 25879 | 4 | — | 0380-user-definitions.js |
| definitionBack | 25885 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 25901 | 1 | — | 0380-user-definitions.js |
| openDefs | 25902 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26046 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26054 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26073 | 9 | — | 0390-exchange-rates.js |
| openRates | 26082 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26116 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26126 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26127 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26136 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26147 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26157 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26201 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26222 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26234 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26247 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26260 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26261 | 28 | — | 0400-history-search-selection.js |
| selKey | 26294 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26295 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26319 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26344 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26352 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26381 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26389 | 12 | — | 0400-history-search-selection.js |
| selMore | 26401 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26474 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26479 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26491 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26492 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26508 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26517 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26542 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26567 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26581 | 7 | — | 0410-memory-keys.js |
| showMemory | 26588 | 9 | — | 0410-memory-keys.js |
| memOp | 26603 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26620 | 3 | — | 0410-memory-keys.js |
| memAdd | 26623 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26678 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26683 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26700 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26710 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26716 | 5 | — | 0420-what-is-new.js |
| closeNews | 26723 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26724 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26775 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26798 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26799 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26802 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26813 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26815 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26844 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26854 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26859 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26868 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26918 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26920 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26936 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26945 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26954 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26972 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26994 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27012 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27021 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27038 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27041 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27047 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27056 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27066 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27077 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27101 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27122 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27123 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27137 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27143 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27149 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27164 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27268 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27275 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27303 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27309 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27318 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27325 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27332 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27334 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27340 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27345 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27350 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27351 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27352 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27361 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27366 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27377 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27384 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27408 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27411 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27428 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27459 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27466 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27469 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27472 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27476 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27487 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27506 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27725 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27743 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27745 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27753 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27756 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27765 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27772 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27779 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27807 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27808 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27812 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27824 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27838 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27900 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27933 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28021 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28034 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28067 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28131 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28133 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28171 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28178 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28180 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28181 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28183 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28185 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28187 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28190 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28194 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28196 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28197 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28198 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28200 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28202 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28219 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28224 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28283 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28293 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28303 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28401 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28475 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28524 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28598 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28638 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28644 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28702 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28709 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28711 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28731 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28732 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28733 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28735 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28738 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28739 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28785 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28800 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28804 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28810 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28816 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28862 | 1 | — | 0450-conversion.js |
| fuelFrom | 28863 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28866 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28885 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28887 | 5 | — | 0460-statistics-1.js |
| statNum | 28893 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28908 | 5 | — | 0460-statistics-1.js |
| statVal | 28917 | 4 | — | 0460-statistics-1.js |
| statPlain | 28929 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28940 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28952 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28964 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28977 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28984 | 4 | — | 0460-statistics-1.js |
| statMedian | 28994 | 1 | — | 0460-statistics-1.js |
| statSum | 28998 | 5 | — | 0460-statistics-1.js |
| statOne | 29004 | 17 | — | 0460-statistics-1.js |
| allSame | 29024 | 1 | — | 0460-statistics-1.js |
| statLine | 29027 | 17 | — | 0460-statistics-1.js |
| statR2 | 29046 | 10 | — | 0460-statistics-1.js |
| statModels | 29057 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29176 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29186 | 14 | — | 0460-statistics-1.js |
| slipKey | 29228 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29230 | 155 | — | 0460-statistics-1.js |
| importDecode | 29400 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29417 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29438 | 7 | — | 0460-statistics-1.js |
| importParse | 29446 | 33 | — | 0460-statistics-1.js |
| importFailText | 29479 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29490 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29505 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29580 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29604 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29610 | 2 | — | 0460-statistics-1.js |
| noteWord | 29614 | 1 | — | 0460-statistics-1.js |
| noteUses | 29616 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29630 | 666 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30301 | 9 | — | 0460-statistics-1.js |
| DISTS | 30311 | 7 | — | 0460-statistics-1.js |
| distCheck | 30320 | 7 | — | 0460-statistics-1.js |
| distPdf | 30328 | 14 | — | 0460-statistics-1.js |
| distMoments | 30363 | 7 | — | 0470-statistics-2.js |
| distRange | 30370 | 8 | — | 0470-statistics-2.js |
| distExpr | 30384 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30401 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30444 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30472 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30488 | 8 | — | 0470-statistics-2.js |
| tickNum | 30496 | 1 | — | 0470-statistics-2.js |
| binStep | 30500 | 10 | — | 0470-statistics-2.js |
| statPoly | 30511 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30532 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30534 | 1 | — | 0470-statistics-2.js |
| statsNow | 30540 | 1 | — | 0470-statistics-2.js |
| statsWith | 30547 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30559 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30582 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30596 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31334 | 181 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31721 | 1 | — | 0480-tools-1.js |
| toolMatches | 31722 | 6 | — | 0480-tools-1.js |
| toolTexts | 31733 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31746 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31755 | 4 | — | 0480-tools-1.js |
| toolMoment | 31764 | 1 | — | 0480-tools-1.js |
| toolCopy | 31765 | 1 | — | 0480-tools-1.js |
| toolKeep | 31766 | 1 | — | 0480-tools-1.js |
| toolMemo | 31768 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31769 | 1 | — | 0480-tools-1.js |
| itApi | 31770 | 8 | — | 0480-tools-1.js |
| loadCAD | 31779 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31785 | 4 | — | 0480-tools-1.js |
| cadApi | 31789 | 12 | — | 0480-tools-1.js |
| openCAD | 31801 | 4 | — | 0480-tools-1.js |
| pickCad | 31807 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31832 | 8 | — | 0480-tools-1.js |
| cadArrived | 31840 | 26 | — | 0480-tools-1.js |
| loadAR | 31867 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31870 | 4 | — | 0480-tools-1.js |
| arApi | 31876 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31883 | 3 | — | 0480-tools-1.js |
| loadTech | 31889 | 4 | — | 0480-tools-1.js |
| jsonOf | 31893 | 1 | — | 0480-tools-1.js |
| techApi | 31894 | 23 | — | 0480-tools-1.js |
| openTech | 31917 | 3 | — | 0480-tools-1.js |
| addToolLine | 31922 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31936 | 1 | — | 0480-tools-1.js |
| itKindOf | 31941 | 15 | — | 0480-tools-1.js |
| itWork | 31956 | 4 | — | 0480-tools-1.js |
| itPreview | 31961 | 8 | — | 0480-tools-1.js |
| itCommit | 31970 | 8 | — | 0480-tools-1.js |
| updateItBand | 31981 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31997 | 3 | — | 0480-tools-1.js |
| useTool | 32000 | 11 | — | 0480-tools-1.js |
| toolRow | 32011 | 5 | — | 0480-tools-1.js |
| openTools | 32016 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32082 | 2 | — | 0480-tools-1.js |
| PV | 32085 | 23 | — | 0480-tools-1.js |
| PHYS | 32110 | 144 | — | 0480-tools-1.js |
| sigDigits | 32255 | 8 | — | 0480-tools-1.js |
| sigRound | 32265 | 13 | — | 0480-tools-1.js |
| unitShow | 32279 | 1 | — | 0480-tools-1.js |
| supNum | 32280 | 1 | — | 0480-tools-1.js |
| unitDim | 32283 | 8 | — | 0480-tools-1.js |
| physValue | 32293 | 15 | — | 0480-tools-1.js |
| physParse | 32309 | 6 | — | 0480-tools-1.js |
| physSolve | 32316 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32357 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32558 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32559 | 1 | — | 0480-tools-1.js |
| prRng | 32562 | 5 | — | 0480-tools-1.js |
| prGcd | 32567 | 1 | — | 0480-tools-1.js |
| prQ | 32568 | 1 | — | 0480-tools-1.js |
| prQtext | 32569 | 1 | — | 0480-tools-1.js |
| prPoly | 32572 | 9 | — | 0480-tools-1.js |
| prMake | 32582 | 75 | — | 0480-tools-1.js |
| prSteps | 32658 | 1 | — | 0480-tools-1.js |
| prAsk | 32659 | 6 | — | 0480-tools-1.js |
| prAnswer | 32666 | 8 | — | 0480-tools-1.js |
| prParts | 32675 | 7 | — | 0480-tools-1.js |
| prJudge | 32683 | 23 | — | 0480-tools-1.js |
| prHint | 32707 | 11 | — | 0480-tools-1.js |
| prRedo | 32718 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32719 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32720 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32724 | 2 | — | 0480-tools-1.js |
| prIsIT | 32726 | 1 | — | 0480-tools-1.js |
| prSub | 32727 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32728 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32729 | 76 | — | 0480-tools-1.js |
| prAskIT | 32805 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32831 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32843 | 18 | — | 0480-tools-1.js |
| prHintIT | 32862 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32890 | 32 | — | 0480-tools-1.js |
| itGoName | 33038 | 6 | — | 0490-tools-2.js |
| itGo | 33044 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33049 | 23 | — | 0490-tools-2.js |
| openITIndex | 33072 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33086 | 13 | — | 0490-tools-2.js |
| prPrint | 33099 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33109 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33219 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33303 | 1 | — | 0490-tools-2.js |
| cardOf | 33312 | 1 | — | 0490-tools-2.js |
| levelName | 33313 | 1 | — | 0490-tools-2.js |
| openLearn | 33314 | 30 | — | 0490-tools-2.js |
| cardGraph | 33345 | 34 | — | 0490-tools-2.js |
| cardExample | 33383 | 18 | — | 0490-tools-2.js |
| cardSection | 33401 | 1 | — | 0490-tools-2.js |
| symLearned | 33418 | 1 | — | 0490-tools-2.js |
| symDictInto | 33419 | 26 | — | 0490-tools-2.js |
| symExample | 33449 | 7 | — | 0490-tools-2.js |
| symSlider | 33457 | 25 | — | 0490-tools-2.js |
| openSymCard | 33483 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33510 | 33 | — | 0490-tools-2.js |
| openCard | 33544 | 34 | — | 0490-tools-2.js |
| autoArgs | 33579 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33589 | 27 | — | 0490-tools-2.js |
| keyWhere | 33620 | 8 | — | 0490-tools-2.js |
| howShown | 33628 | 1 | — | 0490-tools-2.js |
| howGo | 33629 | 1 | — | 0490-tools-2.js |
| howRow | 33630 | 9 | — | 0490-tools-2.js |
| cardForLine | 33640 | 24 | — | 0490-tools-2.js |
| cardKeys | 33665 | 1 | — | 0490-tools-2.js |
| cardHow | 33670 | 7 | — | 0490-tools-2.js |
| lsE | 33678 | 1 | — | 0490-tools-2.js |
| lsS | 33679 | 1 | — | 0490-tools-2.js |
| ownText | 33681 | 1 | — | 0490-tools-2.js |
| lessonFill | 33692 | 10 | — | 0490-tools-2.js |
| prHow | 33704 | 1 | — | 0490-tools-2.js |
| unitSheet | 33707 | 10 | — | 0490-tools-2.js |
| newestLine | 33720 | 1 | — | 0490-tools-2.js |
| openToolId | 33721 | 1 | — | 0490-tools-2.js |
| open3dTry | 33722 | 7 | — | 0490-tools-2.js |
| needLine | 33729 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33730 | 36 | — | 0490-tools-2.js |
| openAppCard | 33766 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33785 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33790 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33798 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33810 | 8 | — | 0500-lists.js |
| openLists | 33818 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33828 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33895 | 2 | — | 0510-result-actions.js |
| copyActs | 33897 | 1 | — | 0510-result-actions.js |
| valueSheet | 33898 | 6 | — | 0510-result-actions.js |
| resultSheet | 33912 | 11 | — | 0510-result-actions.js |
| shownToEngine | 33925 | 7 | — | 0510-result-actions.js |
| keepResult | 33939 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34112 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34317 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 34354 | 11 | — | 0520-settings.js |
| fitBar | 34371 | 8 | — | 0520-settings.js |
| fitEntry | 34389 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34405 | 10 | — | 0520-settings.js |
| precisionSheet | 34416 | 14 | — | 0520-settings.js |
| cycle | 34430 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34456 | 5 | — | 0530-about.js |
| shareApp | 34462 | 6 | — | 0530-about.js |
| sendFeedback | 34470 | 9 | — | 0530-about.js |
| openAbout | 34479 | 51 | — | 0530-about.js |
| loadLicenses | 34531 | 10 | — | 0530-about.js |
| openLicenses | 34541 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34571 | 1 | — | 0540-pro.js |
| proPrompt | 34577 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34614 | 5 | — | 0540-pro.js |
| openTerms | 34622 | 1 | — | 0540-pro.js |
| cautionLine | 34628 | 4 | — | 0540-pro.js |
| joinSentences | 34633 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34638 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34650 | 1 | — | 0540-pro.js |
| PRO_LINE | 34652 | 24 | — | 0540-pro.js |
| PRO_INFO | 34677 | 32 | — | 0540-pro.js |
| proFeatures | 34713 | 7 | — | 0540-pro.js |
| proIco | 34743 | 6 | — | 0540-pro.js |
| freeFeatures | 34750 | 6 | — | 0540-pro.js |
| openPro | 34756 | 7 | — | 0540-pro.js |
| proStrip | 34767 | 18 | — | 0540-pro.js |
| fillPro | 34785 | 78 | — | 0540-pro.js |
| buyPro | 34863 | 4 | — | 0540-pro.js |
| restorePro | 34867 | 5 | — | 0540-pro.js |
| proChanged | 34873 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34889 | 30 | — | 0550-export.js |
| plainNumber | 34924 | 4 | — | 0550-export.js |
| clearHistImport | 34936 | 4 | histImport | 0550-export.js |
| importHistory | 34940 | 6 | histImport | 0550-export.js |
| csvContext | 34961 | 6 | — | 0550-export.js |
| readContext | 34967 | 13 | — | 0550-export.js |
| mapSnapshot | 34980 | 1 | — | 0550-export.js |
| fitFormOk | 34985 | 1 | — | 0550-export.js |
| histArith | 34986 | 1 | — | 0550-export.js |
| histValueOk | 34987 | 1 | — | 0550-export.js |
| saysExact | 34990 | 1 | — | 0550-export.js |
| keptValueOk | 34991 | 1 | — | 0550-export.js |
| histDec | 34999 | 1 | — | 0550-export.js |
| histKindCell | 35007 | 1 | — | 0550-export.js |
| histValueCell | 35014 | 1 | — | 0550-export.js |
| histSolFits | 35017 | 9 | — | 0550-export.js |
| histValueFits | 35029 | 21 | — | 0550-export.js |
| histToolFromFile | 35054 | 15 | — | 0550-export.js |
| withZeros | 35071 | 1 | — | 0550-export.js |
| histKeyExpr | 35072 | 1 | — | 0550-export.js |
| histFromComma | 35074 | 7 | — | 0550-export.js |
| histFromFile | 35085 | 6 | — | 0550-export.js |
| histExprFromFile | 35094 | 4 | — | 0550-export.js |
| histMinute | 35100 | 1 | — | 0550-export.js |
| histFileSame | 35113 | 23 | — | 0550-export.js |
| histAnswerKey | 35139 | 6 | — | 0550-export.js |
| histSameLine | 35148 | 2 | — | 0550-export.js |
| renumberRead | 35154 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35169 | 6 | — | 0550-export.js |
| parseHistoryFile | 35176 | 91 | — | 0550-export.js |
| histCsvKey | 35292 | 1 | — | 0550-export.js |
| readHistoryFile | 35301 | 85 | histPinned | 0550-export.js |
| historyFileText | 35390 | 1 | — | 0550-export.js |
| exportHistory | 35393 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35424 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35429 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35437 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35447 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35453 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35462 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35480 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35510 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35533 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35540 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35575 | 7 | — | 0570-back-pause.js |
| resetKeys | 35586 | 5 | — | 0570-back-pause.js |
| resetSheet | 35591 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35616 | 12 | — | 0570-back-pause.js |
| undoReady | 35630 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35634 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35636 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35639 | 7 | — | 0570-back-pause.js |
| resetAll | 35646 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35676 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35685 | 23 | — | 0570-back-pause.js |
| defsOf | 35708 | 1 | — | 0570-back-pause.js |
| namesGone | 35710 | 10 | — | 0570-back-pause.js |
| putBackLater | 35723 | 7 | — | 0570-back-pause.js |
| lostSheet | 35732 | 10 | — | 0570-back-pause.js |
| resetUndo | 35742 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35803 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35812 | 4 | — | 0570-back-pause.js |
| plainObj | 35816 | 1 | — | 0570-back-pause.js |
| keptInner | 35818 | 1 | — | 0570-back-pause.js |
| nameOk | 35820 | 1 | — | 0570-back-pause.js |
| textOk | 35821 | 1 | — | 0570-back-pause.js |
| defVarOk | 35822 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35823 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35826 | 2 | — | 0570-back-pause.js |
| backupValue | 35829 | 57 | — | 0570-back-pause.js |
| backupCheck | 35889 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35938 | 4 | — | 0570-back-pause.js |
| utf8Size | 35963 | 10 | — | 0570-back-pause.js |
| megabytes | 35973 | 1 | — | 0570-back-pause.js |
| groupedInt | 35974 | 1 | — | 0570-back-pause.js |
| backupOver | 35976 | 35 | — | 0570-back-pause.js |
| backupData | 36012 | 24 | — | 0570-back-pause.js |
| backupExport | 36036 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36073 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36087 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36105 | 13 | — | 0570-back-pause.js |
| backupArrived | 36119 | 7 | — | 0570-back-pause.js |
| backupSheet | 36127 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36157 | 1 | — | 0570-back-pause.js |
| defineEach | 36159 | 12 | — | 0570-back-pause.js |
| backupApply | 36171 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36222 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36223 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36256 | 3 | — | 0580-boot.js |
| activeSkin | 36259 | 1 | — | 0580-boot.js |
| skinFace | 36261 | 6 | — | 0580-boot.js |
| openSettingAt | 36268 | 8 | — | 0580-boot.js |
| openThemes | 36277 | 5 | — | 0580-boot.js |
| closeSkinTip | 36287 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36288 | 21 | skinTip | 0580-boot.js |
| tellBars | 36312 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36322 | 7 | — | 0580-boot.js |
| addKeyHint | 36330 | 4 | — | 0580-boot.js |
| syncKeyHints | 36334 | 6 | — | 0580-boot.js |
| fitKeyHints | 36342 | 13 | — | 0580-boot.js |
| applyTheme | 36356 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36387 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36411 | 20 | — | 0580-boot.js |
| chooseLanguage | 36434 | 5 | — | 0580-boot.js |
| langAutoLabel | 36440 | 5 | — | 0580-boot.js |
| langAutoNote | 36445 | 1 | — | 0580-boot.js |
| setLanguage | 36446 | 25 | — | 0580-boot.js |
| boot | 36495 | 28 | — | 0580-boot.js |
| startupMark | 36528 | 8 | — | 0580-boot.js |
| startEngine | 36536 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
