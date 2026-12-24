# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,963、ページの関数の一番上の関数 1,644、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23009 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30904 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29935 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24396 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5175 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22753 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25834 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27803 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34456 | 208 | settings | 0520-settings.js |
| openPlot | 13640 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31656 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16563 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25048 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21839 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32706 | 187 | tools | 0480-tools-1.js |
| openWhole | 8977 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19157 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20832 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19923 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16786 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21631 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11347 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29535 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26187 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32457 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16306 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17349 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4650 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16058 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14338 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11515 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1792 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2783 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28037 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1636 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10707 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1799 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2288 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2524 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26359 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8100 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2748 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26487 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29808 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1796 | 48 | 2 | keepLine, releaseKept |
| histSel | 1774 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1801 | 7 | 2 | liveCell, liveCellOff |
| page | 2083 | 7 | 2 | setPage, settingsChanged |
| sugData | 12464 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1776 | 5 | 2 | memAdd, memOp |
| backupTip | 36590 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1774 | 4 | 2 | closeNews, showNews |
| fromBand | 1802 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5141 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5141 | 3 | 2 | commit, commitWork |
| skinTip | 36655 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1774 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1801 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1872 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1800 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5141 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11898 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12464 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35298 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3426 | 11 | 1 | startEngine |
| ansNos | 1654 | 10 | 1 | setAnsNos |
| PRO | 1202 | 6 | 1 | proChanged |
| keysFolded | 2332 | 6 | 1 | foldKeys |
| dualKeys | 2288 | 5 | 1 | applyDualKeys |
| histTouching | 1815 | 4 | 1 | histTouchEnd |
| rpnKeys | 2243 | 4 | 1 | buildKeypad |
| digitsSeen | 27241 | 4 | 1 | digitsMark |
| histReveal | 1805 | 3 | 1 | revealHistLine |
| pinch | 1932 | 3 | 1 | bindPinch |
| engineName | 34811 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1800 | 2 | 1 | showPreview |
| progEl | 2460 | 2 | 1 | progBand |
| previewTimer | 3426 | 2 | 1 | exprChanged |
| busyTimer | 5141 | 2 | 1 | commitWork |
| flashTimer | 5461 | 2 | 1 | flashRecorded |
| heldTimer | 377 | 1 | 1 | heldNote |
| fitScales | 807 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 336 | 1 | — | 0020-helpers.js |
| trf | 339 | 1 | — | 0020-helpers.js |
| vibrate | 344 | 1 | — | 0020-helpers.js |
| toast | 349 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 378 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 383 | 7 | toastTimer | 0020-helpers.js |
| copyText | 392 | 4 | — | 0020-helpers.js |
| openUrl | 396 | 4 | — | 0020-helpers.js |
| manualLang | 410 | 1 | — | 0020-helpers.js |
| manualUrl | 411 | 1 | — | 0020-helpers.js |
| manualPdf | 412 | 1 | — | 0020-helpers.js |
| loadManual | 413 | 11 | — | 0020-helpers.js |
| openManualWeb | 425 | 4 | — | 0020-helpers.js |
| openManual | 430 | 13 | — | 0020-helpers.js |
| renderManual | 443 | 32 | — | 0020-helpers.js |
| manualGo | 475 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 575 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 785 | 1 | — | 0040-settings.js |
| clampText | 786 | 1 | — | 0040-settings.js |
| textFactor | 787 | 1 | — | 0040-settings.js |
| textScale | 788 | 1 | — | 0040-settings.js |
| histScale | 789 | 1 | — | 0040-settings.js |
| wrapMode | 797 | 1 | — | 0040-settings.js |
| wrapChars | 798 | 1 | — | 0040-settings.js |
| applyWrap | 799 | 5 | — | 0040-settings.js |
| applyTextSize | 808 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 824 | 5 | refitT | 0040-settings.js |
| setTextFactor | 831 | 8 | — | 0040-settings.js |
| saveSettings | 889 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 909 | 4 | — | 0050-number-format.js |
| localeFormat | 916 | 11 | — | 0050-number-format.js |
| groupLike | 934 | 14 | — | 0050-number-format.js |
| applyNumFmt | 949 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 981 | 14 | — | 0050-number-format.js |
| isDigit | 995 | 1 | — | 0050-number-format.js |
| ungroupDots | 1001 | 5 | — | 0050-number-format.js |
| unApart | 1009 | 1 | — | 0050-number-format.js |
| toInternal | 1010 | 12 | — | 0050-number-format.js |
| basedPoint | 1023 | 1 | — | 0050-number-format.js |
| toDisplay | 1026 | 1 | — | 0050-number-format.js |
| answerDisplay | 1028 | 1 | — | 0050-number-format.js |
| withSigns | 1029 | 7 | — | 0050-number-format.js |
| displayed | 1036 | 8 | — | 0050-number-format.js |
| mathSource | 1061 | 13 | — | 0050-number-format.js |
| commaMath | 1075 | 17 | — | 0050-number-format.js |
| decSign | 1093 | 1 | — | 0050-number-format.js |
| digitSpaces | 1105 | 27 | — | 0050-number-format.js |
| groupedRun | 1135 | 11 | — | 0050-number-format.js |
| barsProblem | 1149 | 5 | — | 0050-number-format.js |
| formatProblem | 1155 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1203 | 8 | — | 0060-pro.js |
| proOffered | 1211 | 1 | — | 0060-pro.js |
| hasPro | 1212 | 1 | — | 0060-pro.js |
| proGate | 1283 | 6 | — | 0060-pro.js |
| maxPrecision | 1289 | 1 | — | 0060-pro.js |
| try3dLeft | 1299 | 4 | — | 0060-pro.js |
| can3d | 1303 | 1 | — | 0060-pro.js |
| may3d | 1305 | 1 | — | 0060-pro.js |
| open3dOk | 1307 | 6 | — | 0060-pro.js |
| startTry3d | 1313 | 6 | — | 0060-pro.js |
| endTry3d | 1320 | 7 | — | 0060-pro.js |
| showTry3d | 1327 | 1 | — | 0060-pro.js |
| trycadLeft | 1332 | 1 | — | 0060-pro.js |
| trycadMark | 1336 | 1 | — | 0060-pro.js |
| trycadWasOn | 1337 | 1 | — | 0060-pro.js |
| cadOk | 1338 | 12 | — | 0060-pro.js |
| endTrycad | 1350 | 6 | — | 0060-pro.js |
| left3d | 1358 | 6 | — | 0060-pro.js |
| reviewApi | 1388 | 4 | — | 0060-pro.js |
| reviewRec | 1392 | 1 | — | 0060-pro.js |
| installTime | 1400 | 6 | — | 0060-pro.js |
| reviewWhy | 1407 | 22 | — | 0060-pro.js |
| reviewMoment | 1430 | 6 | — | 0060-pro.js |
| askReview | 1436 | 6 | — | 0060-pro.js |
| reviewNote | 1442 | 1 | — | 0060-pro.js |
| noteUse | 1448 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1453 | 9 | — | 0060-pro.js |
| reviewDone | 1463 | 7 | — | 0060-pro.js |
| decimalsOnly | 1477 | 1 | — | 0060-pro.js |
| optsFor | 1478 | 4 | — | 0060-pro.js |
| addNotes | 1485 | 4 | — | 0060-pro.js |
| exactBeside | 1492 | 4 | — | 0060-pro.js |
| plainerForms | 1496 | 17 | — | 0060-pro.js |
| engineOpts | 1513 | 7 | — | 0060-pro.js |
| timeLimit | 1543 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1561 | 14 | — | 0070-history.js |
| histLineCheck | 1601 | 16 | — | 0070-history.js |
| validAnsNo | 1617 | 1 | — | 0070-history.js |
| histNoOf | 1635 | 1 | — | 0070-history.js |
| numberLines | 1638 | 6 | histNo | 0070-history.js |
| ansSkip | 1653 | 1 | — | 0070-history.js |
| setAnsNos | 1662 | 4 | ansNos | 0070-history.js |
| ansOf | 1668 | 13 | — | 0070-history.js |
| ansFollowHistory | 1683 | 9 | — | 0070-history.js |
| ansOfNow | 1693 | 7 | — | 0070-history.js |
| keepAsAns | 1702 | 15 | — | 0070-history.js |
| ansNowIndex | 1718 | 6 | — | 0070-history.js |
| ansNowAt | 1725 | 6 | — | 0070-history.js |
| toAsk | 1746 | 1 | — | 0070-history.js |
| askUses | 1747 | 16 | — | 0070-history.js |
| saveHistoryNow | 1764 | 1 | — | 0070-history.js |
| trimHistory | 1767 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1826 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1832 | 1 | — | 0080-elements-1.js |
| histUser | 1833 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1834 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1860 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1875 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1886 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1908 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1914 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1933 | 1 | — | 0080-elements-1.js |
| pinchApply | 1936 | 9 | — | 0080-elements-1.js |
| freezeLong | 1949 | 9 | — | 0080-elements-1.js |
| thawLong | 1958 | 1 | — | 0080-elements-1.js |
| bindPinch | 1959 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2069 | 1 | — | 0080-elements-1.js |
| makeKey | 2108 | 45 | — | 0080-elements-1.js |
| bindPress | 2156 | 26 | — | 0080-elements-1.js |
| openVarPop | 2185 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2199 | 1 | — | 0080-elements-1.js |
| symPage | 2203 | 23 | — | 0080-elements-1.js |
| symFields | 2227 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2244 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2290 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2313 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2314 | 12 | — | 0080-elements-1.js |
| foldKeys | 2333 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2349 | 35 | — | 0080-elements-1.js |
| setPage | 2384 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2397 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2410 | 9 | — | 0080-elements-1.js |
| progOn | 2430 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2431 | 4 | — | 0080-elements-1.js |
| progType | 2436 | 7 | — | 0080-elements-1.js |
| progInt | 2444 | 5 | — | 0080-elements-1.js |
| progParts | 2449 | 11 | — | 0080-elements-1.js |
| progBand | 2461 | 10 | progEl | 0080-elements-1.js |
| progSave | 2471 | 1 | — | 0080-elements-1.js |
| rpnClean | 2487 | 10 | — | 0080-elements-1.js |
| rpnItem | 2498 | 8 | — | 0080-elements-1.js |
| rpnLine | 2507 | 1 | — | 0080-elements-1.js |
| rpnFill | 2509 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2516 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2523 | 1 | — | 0080-elements-1.js |
| rpnSave | 2525 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2526 | 1 | — | 0080-elements-1.js |
| rpnKey | 2530 | 7 | — | 0080-elements-1.js |
| rpnArg | 2540 | 14 | — | 0080-elements-1.js |
| rpnWork | 2557 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2567 | 1 | — | 0080-elements-1.js |
| rpnTake | 2568 | 15 | — | 0080-elements-1.js |
| rpnOp | 2583 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2608 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2619 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2630 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2636 | 7 | — | 0080-elements-1.js |
| rpnShown | 2647 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2660 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2691 | 6 | — | 0080-elements-1.js |
| progRefresh | 2698 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2703 | 37 | — | 0080-elements-1.js |
| offerUndo | 2749 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2754 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2772 | 8 | — | 0080-elements-1.js |
| tgt | 2784 | 1 | — | 0080-elements-1.js |
| targetChanged | 2785 | 1 | — | 0080-elements-1.js |
| boxSelected | 2787 | 1 | — | 0080-elements-1.js |
| insert | 2788 | 32 | — | 0080-elements-1.js |
| naturalKey | 2825 | 17 | — | 0080-elements-1.js |
| naturalMove | 2844 | 11 | — | 0080-elements-1.js |
| mlOn | 2862 | 1 | — | 0080-elements-1.js |
| mlSetup | 2873 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2902 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2904 | 1 | — | 0080-elements-1.js |
| mlFromField | 2907 | 12 | — | 0080-elements-1.js |
| mlChanged | 2920 | 12 | — | 0080-elements-1.js |
| mlWords | 2933 | 5 | — | 0080-elements-1.js |
| mlTeX | 2943 | 15 | — | 0080-elements-1.js |
| mlInsert | 2959 | 11 | — | 0080-elements-1.js |
| mlAction | 2971 | 9 | — | 0080-elements-1.js |
| action | 2980 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3070 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3188 | 14 | — | 0080-elements-1.js |
| autosize | 3202 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3224 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3231 | 15 | — | 0080-elements-1.js |
| revealX | 3246 | 15 | — | 0080-elements-1.js |
| focusExpr | 3261 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3279 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3319 | 1 | — | 0086-key-modes.js |
| kmParen | 3321 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3327 | 5 | — | 0086-key-modes.js |
| kmPlace | 3334 | 4 | — | 0086-key-modes.js |
| kmBuild | 3338 | 15 | — | 0086-key-modes.js |
| kmSet | 3353 | 4 | — | 0086-key-modes.js |
| kmSync | 3358 | 18 | — | 0086-key-modes.js |
| kmLeave | 3377 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3381 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3399 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3410 | 6 | — | 0090-elements-2.js |
| normalizeField | 3416 | 7 | — | 0090-elements-2.js |
| noteField | 3433 | 9 | — | 0090-elements-2.js |
| stepField | 3442 | 13 | — | 0090-elements-2.js |
| syncTyping | 3457 | 1 | — | 0090-elements-2.js |
| exprChanged | 3458 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3479 | 1 | — | 0090-elements-2.js |
| asRead | 3480 | 1 | — | 0090-elements-2.js |
| treeProblem | 3482 | 17 | — | 0090-elements-2.js |
| isOpen | 3500 | 1 | — | 0090-elements-2.js |
| updateMathView | 3504 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3534 | 8 | — | 0090-elements-2.js |
| mathMarks | 3545 | 9 | — | 0090-elements-2.js |
| naturalSource | 3557 | 8 | — | 0090-elements-2.js |
| revealAt | 3565 | 10 | — | 0090-elements-2.js |
| revealIn | 3576 | 5 | — | 0090-elements-2.js |
| inputNotes | 3613 | 74 | — | 0090-elements-2.js |
| withNotes | 3689 | 10 | — | 0090-elements-2.js |
| previewFor | 3701 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3726 | 9 | — | 0090-elements-2.js |
| previewRefs | 3738 | 9 | — | 0090-elements-2.js |
| runPreview | 3747 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3784 | 16 | — | 0090-elements-2.js |
| shownText | 3801 | 6 | — | 0090-elements-2.js |
| displayResult | 3807 | 6 | — | 0090-elements-2.js |
| copyResultText | 3815 | 5 | — | 0090-elements-2.js |
| latexOf | 3823 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3857 | 20 | — | 0090-elements-2.js |
| ungroupText | 3879 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3885 | 4 | — | 0090-elements-2.js |
| resultText | 3889 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3900 | 40 | — | 0090-elements-2.js |
| supText | 3953 | 1 | — | 0090-elements-2.js |
| topApprox | 3955 | 13 | — | 0090-elements-2.js |
| resultLines | 3969 | 7 | — | 0090-elements-2.js |
| hasUnits | 3977 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3983 | 7 | — | 0090-elements-2.js |
| numberNodes | 3993 | 41 | — | 0090-elements-2.js |
| plainInto | 4035 | 14 | — | 0090-elements-2.js |
| groupText | 4055 | 14 | — | 0090-elements-2.js |
| mathWords | 4073 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4137 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4168 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4205 | 7 | — | 0090-elements-2.js |
| showResult | 4212 | 20 | — | 0090-elements-2.js |
| showReply | 4232 | 1 | — | 0090-elements-2.js |
| fitLines | 4235 | 33 | — | 0090-elements-2.js |
| isMathWord | 4271 | 1 | — | 0090-elements-2.js |
| mathResult | 4274 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4414 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4415 | 6 | — | 0090-elements-2.js |
| localMessage | 4421 | 13 | — | 0090-elements-2.js |
| sayable | 4442 | 1 | — | 0090-elements-2.js |
| POLE | 4443 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4444 | 1 | — | 0090-elements-2.js |
| typedCall | 4446 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4450 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4461 | 1 | — | 0100-giac-1.js |
| casKind | 4465 | 4 | — | 0100-giac-1.js |
| lateReply | 4469 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4471 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4482 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4483 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4493 | 7 | — | 0100-giac-1.js |
| casHint | 4501 | 13 | — | 0100-giac-1.js |
| casLoad | 4517 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4521 | 9 | — | 0100-giac-1.js |
| casFailText | 4532 | 1 | — | 0100-giac-1.js |
| casPlain | 4539 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4540 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4545 | 6 | — | 0100-giac-1.js |
| casChecks | 4554 | 1 | — | 0100-giac-1.js |
| casSame | 4555 | 1 | — | 0100-giac-1.js |
| casClose | 4555 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4556 | 1 | — | 0100-giac-1.js |
| casCheck | 4556 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4563 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4593 | 21 | — | 0100-giac-1.js |
| casAngled | 4619 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4625 | 12 | — | 0100-giac-1.js |
| casSigned | 4640 | 9 | — | 0100-giac-1.js |
| casTry | 4650 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4796 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4819 | 64 | — | 0100-giac-1.js |
| whyNone | 4884 | 6 | — | 0100-giac-1.js |
| topArgs | 4891 | 10 | — | 0100-giac-1.js |
| orderNote | 4903 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4906 | 1 | — | 0100-giac-1.js |
| engineForm | 4907 | 1 | — | 0100-giac-1.js |
| exactAgain | 4918 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4929 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4967 | 15 | — | 0100-giac-1.js |
| quantityName | 4982 | 1 | — | 0100-giac-1.js |
| dimText | 4984 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4996 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5001 | 25 | — | 0100-giac-1.js |
| showPreview | 5034 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5046 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5047 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5048 | 36 | — | 0100-giac-1.js |
| inchHint | 5087 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5098 | 1 | — | 0100-giac-1.js |
| symbolNote | 5101 | 21 | — | 0100-giac-1.js |
| inchNote | 5122 | 11 | — | 0100-giac-1.js |
| cutMessage | 5134 | 6 | — | 0100-giac-1.js |
| commit | 5156 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5172 | 3 | — | 0100-giac-1.js |
| commitWork | 5175 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5455 | 1 | — | 0100-giac-1.js |
| keptStale | 5456 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5458 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5462 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5469 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5515 | 19 | — | 0100-giac-1.js |
| releaseKept | 5536 | 31 | kept | 0100-giac-1.js |
| keptCut | 5573 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5624 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5649 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5659 | 16 | — | 0100-giac-1.js |
| definitionMade | 5675 | 24 | — | 0100-giac-1.js |
| setInput | 5699 | 11 | — | 0100-giac-1.js |
| hasAns | 5716 | 1 | — | 0110-giac-2.js |
| ansResolved | 5717 | 14 | — | 0110-giac-2.js |
| ansAgain | 5736 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5760 | 7 | — | 0110-giac-2.js |
| announce | 5792 | 7 | — | 0110-giac-2.js |
| formBoxes | 5825 | 1 | — | 0110-giac-2.js |
| cfRow | 5827 | 1 | — | 0110-giac-2.js |
| cfCol | 5828 | 1 | — | 0110-giac-2.js |
| cfOp | 5829 | 1 | — | 0110-giac-2.js |
| cfBig | 5830 | 1 | — | 0110-giac-2.js |
| cfT | 5831 | 1 | — | 0110-giac-2.js |
| cfLbl | 5832 | 1 | — | 0110-giac-2.js |
| textWidth | 5932 | 1 | — | 0110-giac-2.js |
| cfTeX | 5934 | 1 | — | 0110-giac-2.js |
| renderTeX | 5935 | 4 | — | 0110-giac-2.js |
| scanBox | 5943 | 11 | — | 0110-giac-2.js |
| boxText | 5955 | 5 | — | 0110-giac-2.js |
| asUnknown | 5963 | 5 | — | 0110-giac-2.js |
| formUnknown | 5971 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5973 | 9 | — | 0110-giac-2.js |
| formVar | 5983 | 5 | — | 0110-giac-2.js |
| formValue | 5988 | 10 | — | 0110-giac-2.js |
| eqNames | 5999 | 4 | — | 0110-giac-2.js |
| countEq | 6003 | 1 | — | 0110-giac-2.js |
| formProblems | 6005 | 36 | — | 0110-giac-2.js |
| formMissing | 6042 | 9 | — | 0110-giac-2.js |
| openForm | 6052 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6175 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6237 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6261 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6311 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6315 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6350 | 7 | — | 0110-giac-2.js |
| showCellPos | 6357 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6362 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6391 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6401 | 1 | — | 0110-giac-2.js |
| buildEquations | 6402 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6436 | 2 | — | 0110-giac-2.js |
| removeEquation | 6438 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6449 | 6 | — | 0110-giac-2.js |
| eqSide | 6456 | 5 | — | 0110-giac-2.js |
| solveExpr | 6461 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6475 | 4 | — | 0110-giac-2.js |
| closeForm | 6479 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6491 | 4 | — | 0110-giac-2.js |
| focusBox | 6498 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6507 | 11 | — | 0110-giac-2.js |
| formEnter | 6521 | 17 | — | 0110-giac-2.js |
| formChanged | 6538 | 68 | — | 0110-giac-2.js |
| revealResult | 6610 | 14 | — | 0110-giac-2.js |
| formInsert | 6625 | 17 | — | 0110-giac-2.js |
| formCalculate | 6642 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6675 | 8 | — | 0110-giac-2.js |
| formRestore | 6683 | 8 | — | 0110-giac-2.js |
| formRemember | 6692 | 19 | — | 0110-giac-2.js |
| keepDraft | 6714 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6719 | 5 | — | 0110-giac-2.js |
| formStep | 6725 | 14 | — | 0110-giac-2.js |
| formClear | 6739 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6750 | 23 | — | 0110-giac-2.js |
| matrixCells | 6774 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6784 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6797 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6814 | 11 | — | 0110-giac-2.js |
| pasteValue | 6827 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6835 | 10 | — | 0110-giac-2.js |
| pastedValues | 6846 | 12 | — | 0110-giac-2.js |
| pasteText | 6860 | 6 | — | 0110-giac-2.js |
| clipApi | 6869 | 1 | — | 0110-giac-2.js |
| clipShow | 6872 | 4 | — | 0110-giac-2.js |
| clipLook | 6876 | 8 | — | 0110-giac-2.js |
| clipPaste | 6884 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6897 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6964 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6973 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7002 | 27 | — | 0110-giac-2.js |
| parseBlock | 7029 | 17 | — | 0110-giac-2.js |
| formPaste | 7046 | 42 | — | 0110-giac-2.js |
| splitTop | 7090 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7101 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7144 | 9 | — | 0110-giac-2.js |
| hasX | 7159 | 1 | — | 0110-giac-2.js |
| r6 | 7160 | 1 | — | 0110-giac-2.js |
| eqVars | 7161 | 4 | — | 0110-giac-2.js |
| formGraphable | 7165 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7185 | 12 | — | 0110-giac-2.js |
| around | 7197 | 1 | — | 0110-giac-2.js |
| pairText | 7198 | 1 | — | 0110-giac-2.js |
| formGraph | 7199 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7283 | 11 | — | 0120-giac-3.js |
| plotSystem | 7295 | 15 | — | 0120-giac-3.js |
| matrixRows | 7321 | 15 | — | 0120-giac-3.js |
| graphRoute | 7336 | 39 | — | 0120-giac-3.js |
| graphOf | 7375 | 23 | — | 0120-giac-3.js |
| graphLabel | 7399 | 2 | — | 0120-giac-3.js |
| plottable | 7406 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7415 | 1 | — | 0120-giac-3.js |
| beforeClose | 7417 | 4 | — | 0120-giac-3.js |
| selectBox | 7423 | 17 | — | 0120-giac-3.js |
| firstPart | 7442 | 1 | — | 0120-giac-3.js |
| referenceParts | 7456 | 1 | — | 0120-giac-3.js |
| referenceText | 7457 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7458 | 1 | — | 0120-giac-3.js |
| lineRefs | 7460 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7461 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7488 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7509 | 20 | — | 0120-giac-3.js |
| putAns | 7532 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7543 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7545 | 1 | — | 0120-giac-3.js |
| hasConstant | 7576 | 4 | — | 0120-giac-3.js |
| rowValue | 7581 | 9 | — | 0120-giac-3.js |
| insertText | 7593 | 1 | — | 0120-giac-3.js |
| wrapValue | 7594 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7597 | 7 | — | 0120-giac-3.js |
| roundHowText | 7605 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7611 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7617 | 1 | — | 0120-giac-3.js |
| sureZeros | 7622 | 5 | — | 0120-giac-3.js |
| farFrom | 7628 | 8 | — | 0120-giac-3.js |
| halfUlp | 7637 | 1 | — | 0120-giac-3.js |
| keptValue | 7645 | 8 | — | 0120-giac-3.js |
| applyUnc | 7655 | 1 | — | 0120-giac-3.js |
| settlePM | 7660 | 1 | — | 0120-giac-3.js |
| settleUnc | 7665 | 22 | — | 0120-giac-3.js |
| pmRight | 7704 | 1 | — | 0120-giac-3.js |
| lossKind | 7705 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7720 | 1 | — | 0120-giac-3.js |
| lossFound | 7724 | 18 | — | 0120-giac-3.js |
| settleLoss | 7744 | 35 | — | 0120-giac-3.js |
| lossPreview | 7781 | 6 | — | 0120-giac-3.js |
| decParts | 7789 | 1 | — | 0120-giac-3.js |
| sigDigits | 7791 | 1 | — | 0120-giac-3.js |
| roundSig | 7793 | 1 | — | 0120-giac-3.js |
| decAgree | 7795 | 1 | — | 0120-giac-3.js |
| curPrecision | 7797 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7801 | 1 | — | 0120-giac-3.js |
| ansBack | 7817 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7835 | 1 | — | 0120-giac-3.js |
| bigGet | 7841 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7844 | 1 | — | 0120-giac-3.js |
| bigTried | 7845 | 1 | — | 0120-giac-3.js |
| hpGet | 7846 | 1 | — | 0120-giac-3.js |
| selUnc | 7850 | 5 | — | 0120-giac-3.js |
| lineUsable | 7856 | 1 | — | 0120-giac-3.js |
| refApprox | 7858 | 6 | — | 0120-giac-3.js |
| refineRefs | 7868 | 36 | — | 0120-giac-3.js |
| askExact | 7910 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7918 | 10 | — | 0120-giac-3.js |
| knowSure | 7930 | 26 | — | 0120-giac-3.js |
| sureRefs | 7957 | 1 | — | 0120-giac-3.js |
| lineAgain | 7963 | 1 | — | 0120-giac-3.js |
| ungrouped | 7964 | 1 | — | 0120-giac-3.js |
| bigExact | 7965 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8006 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8018 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8024 | 4 | — | 0120-giac-3.js |
| insertResult | 8029 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8067 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8076 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8078 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8084 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8085 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8093 | 1 | — | 0120-giac-3.js |
| renderHistory | 8101 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8140 | 4 | — | 0120-giac-3.js |
| drawOlder | 8144 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8159 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8163 | 12 | — | 0120-giac-3.js |
| historyItem | 8176 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8239 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8265 | 16 | — | 0120-giac-3.js |
| oneItems | 8287 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8288 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8289 | 11 | — | 0120-giac-3.js |
| oneLines | 8300 | 14 | — | 0120-giac-3.js |
| edgeFade | 8316 | 6 | — | 0120-giac-3.js |
| fadeSel | 8326 | 1 | — | 0120-giac-3.js |
| fadesIn | 8327 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8340 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8349 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8379 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8430 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8431 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8439 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8474 | 1 | — | 0120-giac-3.js |
| historyMenu | 8475 | 93 | — | 0120-giac-3.js |
| functionOfX | 8571 | 8 | — | 0120-giac-3.js |
| outerParens | 8580 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8599 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8658 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8668 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8678 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8691 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8695 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8707 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8709 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8722 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8725 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8745 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8751 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8752 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8759 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8789 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8790 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8794 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8812 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8930 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8977 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9163 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9225 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9257 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9278 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10392 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10406 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10409 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10415 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10416 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10433 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10437 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10438 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10450 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10460 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10522 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10562 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10691 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10733 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10740 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10741 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10753 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10754 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10755 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10756 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10762 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10788 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10796 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10862 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10904 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10913 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10922 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10931 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10941 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10955 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10971 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10976 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10988 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10989 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10991 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10994 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11000 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11013 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11014 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11016 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11023 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11041 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11052 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11057 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11071 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11087 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 11102 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11103 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11152 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11154 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11197 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11215 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11223 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11244 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11245 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11258 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11274 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11308 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11322 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11329 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11330 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11342 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11347 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11507 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11517 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11535 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11544 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11565 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11571 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11592 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11598 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11608 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11623 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11655 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11660 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11699 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11729 | 4 | — | 0150-a-line-of-the.js |
| layers | 11733 | 17 | — | 0150-a-line-of-the.js |
| panel | 11752 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11797 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11870 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11878 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11899 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11904 | 14 | — | 0160-examples.js |
| runStarter | 11918 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11928 | 1 | — | 0160-examples.js |
| useExample | 12070 | 5 | — | 0160-examples.js |
| openExamples | 12075 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12109 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12149 | 7 | — | 0170-catalogs.js |
| catName | 12193 | 1 | — | 0170-catalogs.js |
| openCatalog | 12312 | 73 | — | 0170-catalogs.js |
| localName | 12390 | 6 | — | 0170-catalogs.js |
| catalogRow | 12396 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12437 | 11 | — | 0170-catalogs.js |
| useItem | 12448 | 5 | — | 0170-catalogs.js |
| unitText | 12490 | 5 | — | 0170-catalogs.js |
| loadSugData | 12495 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12502 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12530 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12546 | 15 | — | 0170-catalogs.js |
| unitsIn | 12563 | 14 | — | 0170-catalogs.js |
| unitNote | 12577 | 1 | — | 0170-catalogs.js |
| conversionChips | 12612 | 13 | — | 0170-catalogs.js |
| nameChips | 12627 | 40 | — | 0170-catalogs.js |
| unitCategory | 12668 | 4 | — | 0170-catalogs.js |
| showSuggest | 12672 | 11 | — | 0170-catalogs.js |
| applySuggest | 12684 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12705 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12747 | 62 | — | 0170-catalogs.js |
| argContext | 12815 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12833 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12869 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12897 | 1 | — | 0180-plot.js |
| topParts | 12899 | 12 | — | 0180-plot.js |
| topEquals | 12912 | 9 | — | 0180-plot.js |
| polarText | 12922 | 1 | — | 0180-plot.js |
| lineItems | 12924 | 28 | — | 0180-plot.js |
| equal2dKey | 12956 | 1 | — | 0180-plot.js |
| equal2dFor | 12957 | 9 | — | 0180-plot.js |
| plotItems | 12966 | 7 | — | 0180-plot.js |
| itemDefines | 12976 | 1 | — | 0180-plot.js |
| boxKind | 12991 | 1 | — | 0180-plot.js |
| tRange | 12993 | 1 | — | 0180-plot.js |
| sampleCurve | 12995 | 27 | — | 0180-plot.js |
| marchCells | 13024 | 48 | — | 0180-plot.js |
| gridAxis | 13072 | 1 | — | 0180-plot.js |
| computeImplicit | 13074 | 50 | — | 0180-plot.js |
| implicitWindow | 13125 | 8 | — | 0180-plot.js |
| shownExpr | 13136 | 1 | — | 0180-plot.js |
| setItems | 13137 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13177 | 1 | — | 0190-sliders.js |
| sliderLetters | 13179 | 10 | — | 0190-sliders.js |
| withSliders | 13190 | 4 | — | 0190-sliders.js |
| sliderOf | 13197 | 9 | — | 0190-sliders.js |
| sliderSet | 13206 | 5 | — | 0190-sliders.js |
| sliderValues | 13211 | 5 | — | 0190-sliders.js |
| sliderShown | 13216 | 1 | — | 0190-sliders.js |
| sliderBox | 13219 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13347 | 22 | — | 0190-sliders.js |
| sliderGif | 13371 | 39 | — | 0190-sliders.js |
| frameWithBand | 13411 | 12 | — | 0190-sliders.js |
| closedCurve | 13425 | 6 | — | 0190-sliders.js |
| selfCrossings | 13437 | 35 | — | 0190-sliders.js |
| crossesItself | 13472 | 38 | — | 0190-sliders.js |
| overlapShare | 13513 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13549 | 1 | — | 0190-sliders.js |
| curveValue | 13550 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13566 | 23 | — | 0190-sliders.js |
| computeCurves | 13589 | 12 | — | 0190-sliders.js |
| curvesBox | 13602 | 8 | — | 0190-sliders.js |
| drawCurves | 13610 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13630 | 10 | — | 0190-sliders.js |
| openPlot | 13640 | 207 | — | 0190-sliders.js |
| openPlotWith | 13855 | 30 | — | 0190-sliders.js |
| askEngine | 13890 | 4 | — | 0190-sliders.js |
| askNumber | 13899 | 4 | — | 0190-sliders.js |
| askText | 13905 | 1 | — | 0190-sliders.js |
| withoutC | 13909 | 8 | — | 0190-sliders.js |
| applyPending | 13918 | 45 | — | 0190-sliders.js |
| compute | 13963 | 98 | — | 0190-sliders.js |
| autoView | 14061 | 50 | — | 0190-sliders.js |
| ctlRoom | 14112 | 4 | — | 0190-sliders.js |
| withoutRoom | 14117 | 5 | — | 0190-sliders.js |
| gifRoom | 14123 | 5 | — | 0190-sliders.js |
| niceStep | 14128 | 6 | — | 0190-sliders.js |
| fmt | 14135 | 7 | — | 0190-sliders.js |
| gridValues | 14144 | 8 | — | 0190-sliders.js |
| viewOk | 14153 | 4 | — | 0190-sliders.js |
| draw | 14157 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14268 | 27 | — | 0190-sliders.js |
| shortValue | 14297 | 10 | — | 0190-sliders.js |
| zoom | 14307 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14338 | 134 | — | 0190-sliders.js |
| showPoint | 14472 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14498 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14546 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14547 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14552 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14568 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14572 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14573 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14588 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14617 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14627 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14648 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14700 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14704 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14707 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14711 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14722 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14733 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14743 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14769 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14785 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14806 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14813 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14820 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14839 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14857 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14859 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14872 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14899 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14901 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14906 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14929 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14949 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14972 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14978 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14985 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15004 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15035 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15047 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15060 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15062 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15067 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15073 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15074 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15076 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15077 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15084 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15095 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15123 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15191 | 62 | — | 0230-area.js |
| syncAreaBox | 15254 | 8 | — | 0230-area.js |
| setAreaOpen | 15264 | 11 | — | 0230-area.js |
| revToggled | 15277 | 11 | — | 0230-area.js |
| revFailed | 15296 | 6 | — | 0230-area.js |
| revLit | 15302 | 1 | — | 0230-area.js |
| revTo3d | 15303 | 25 | — | 0230-area.js |
| revHint | 15330 | 13 | — | 0230-area.js |
| revReady | 15345 | 7 | — | 0230-area.js |
| buildShapes | 15356 | 27 | — | 0230-area.js |
| buildShapes2d | 15383 | 1 | — | 0230-area.js |
| drawShape2d | 15386 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15398 | 23 | — | 0230-area.js |
| areaG | 15421 | 1 | — | 0230-area.js |
| areaTyped | 15425 | 1 | — | 0230-area.js |
| areaPairChanged | 15426 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15498 | 16 | — | 0230-area.js |
| findCrossings | 15518 | 35 | — | 0230-area.js |
| crossingsOver | 15556 | 12 | — | 0230-area.js |
| niceNumber | 15570 | 14 | — | 0230-area.js |
| short | 15584 | 1 | — | 0230-area.js |
| splitRoots | 15586 | 8 | — | 0230-area.js |
| computeArea | 15597 | 11 | — | 0230-area.js |
| areaNotDrawn | 15609 | 10 | — | 0230-area.js |
| areaKey | 15620 | 4 | — | 0230-area.js |
| showAreaMode | 15624 | 7 | — | 0230-area.js |
| setAreaMode | 15631 | 11 | — | 0230-area.js |
| revealArea | 15643 | 9 | — | 0230-area.js |
| computeAreaOnly | 15653 | 75 | — | 0230-area.js |
| seriesY | 15730 | 11 | — | 0230-area.js |
| drawArea | 15741 | 88 | — | 0230-area.js |
| fmtK | 15830 | 5 | — | 0230-area.js |
| revState | 15836 | 4 | — | 0230-area.js |
| revUndoable | 15840 | 12 | — | 0230-area.js |
| revRestore | 15852 | 7 | — | 0230-area.js |
| revOpen | 15860 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15879 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15880 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15882 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15887 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15899 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15902 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15917 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15951 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15958 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15966 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15987 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15997 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16001 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16056 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16058 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16196 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16223 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16306 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16452 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16484 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16497 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16513 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16514 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16516 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16528 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16541 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16548 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16552 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16563 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16769 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16786 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16951 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16969 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16972 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16996 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17016 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17023 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17048 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17061 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17127 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17240 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17275 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17288 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17318 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17340 | 1 | — | 0260-volume.js |
| shapeTo3d | 17342 | 7 | — | 0260-volume.js |
| buildVolume3d | 17349 | 143 | — | 0260-volume.js |
| volumeAuto | 17494 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17506 | 6 | — | 0260-volume.js |
| drawSphere | 17514 | 26 | — | 0260-volume.js |
| clearVolume | 17541 | 8 | — | 0260-volume.js |
| setVolumeShade | 17551 | 15 | — | 0260-volume.js |
| solidNow | 17574 | 7 | — | 0260-volume.js |
| showSolidValues | 17581 | 17 | — | 0260-volume.js |
| solidRefresh | 17599 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17604 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17611 | 30 | — | 0260-volume.js |
| volumeSetup | 17642 | 10 | — | 0260-volume.js |
| realRegion | 17662 | 10 | — | 0260-volume.js |
| findRealRegion | 17672 | 58 | — | 0260-volume.js |
| signChanges | 17731 | 9 | — | 0260-volume.js |
| polar | 17740 | 1 | — | 0260-volume.js |
| regionExpr | 17743 | 6 | — | 0260-volume.js |
| regionNumeric | 17751 | 10 | — | 0260-volume.js |
| regionDigits | 17762 | 1 | — | 0260-volume.js |
| regionExact | 17768 | 1 | — | 0260-volume.js |
| regionIntegral | 17771 | 9 | — | 0260-volume.js |
| aboutValue | 17781 | 1 | — | 0260-volume.js |
| computeVolume | 17784 | 32 | — | 0260-volume.js |
| encOffer | 17819 | 9 | — | 0260-volume.js |
| computeSurface | 17830 | 64 | — | 0260-volume.js |
| encD | 17917 | 1 | — | 0260-volume.js |
| encGrid | 17919 | 5 | — | 0260-volume.js |
| encParts | 17925 | 22 | — | 0260-volume.js |
| encEdge | 17949 | 14 | — | 0260-volume.js |
| nearSimples | 17964 | 12 | — | 0260-volume.js |
| nearSimple | 17976 | 1 | — | 0260-volume.js |
| shiftSq | 17978 | 1 | — | 0260-volume.js |
| encValues | 17980 | 1 | — | 0260-volume.js |
| encRound | 17982 | 39 | — | 0260-volume.js |
| encRect | 18023 | 33 | — | 0260-volume.js |
| encSum | 18058 | 28 | — | 0260-volume.js |
| encNumeric | 18088 | 6 | — | 0260-volume.js |
| encText | 18095 | 12 | — | 0260-volume.js |
| encExpr | 18109 | 13 | — | 0260-volume.js |
| encIntegral | 18124 | 20 | — | 0260-volume.js |
| encRegion | 18147 | 34 | — | 0260-volume.js |
| computeEnclosed | 18182 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18272 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18273 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18286 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18298 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18319 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18321 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18421 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18494 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18511 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18511 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18513 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18520 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18535 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18543 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18549 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18583 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18593 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18605 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18689 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18695 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18704 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18776 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18778 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18787 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18812 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18843 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18909 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18929 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18942 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18953 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18954 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18960 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19010 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19011 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19017 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19041 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19050 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19081 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19088 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19091 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19098 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19116 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19120 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19144 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19151 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19156 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19157 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19341 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19354 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19404 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19412 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19428 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19462 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19480 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19481 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19488 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19494 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19506 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19511 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19526 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19545 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19566 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19616 | 10 | — | 0290-3d-plot-1.js |
| labText | 19627 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19630 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19631 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19642 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19657 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19662 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19681 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19696 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19725 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19727 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19729 | 1 | — | 0290-3d-plot-1.js |
| digits | 19731 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19741 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19745 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19752 | 29 | — | 0290-3d-plot-1.js |
| digText | 19782 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19791 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19793 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19795 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19799 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19811 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19891 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19900 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19916 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19923 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20096 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20123 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20152 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20173 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20185 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20198 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20211 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20269 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20272 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20301 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20379 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20410 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20451 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20496 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20503 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20509 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20518 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20523 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20529 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20530 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20531 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20535 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20536 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20537 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20545 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20597 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20621 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20678 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20708 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20739 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20763 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20770 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20825 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20832 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21043 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21062 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21105 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21108 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21109 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21111 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21115 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21121 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21236 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21285 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21305 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21440 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21453 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21510 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21631 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21796 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21839 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22039 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22060 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22062 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22073 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22092 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22123 | 1 | — | 0310-3d-plot-3.js |
| pp | 22125 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22128 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22135 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22145 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22152 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22190 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22230 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22238 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22245 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22275 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22277 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22284 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22301 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22315 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22390 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22505 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22575 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22604 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22657 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22682 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22741 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22753 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23005 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23009 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23792 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23805 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23826 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23857 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24077 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24078 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24080 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24089 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24090 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24092 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24095 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24096 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24102 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24113 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24114 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24127 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24160 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24174 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24194 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24217 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24241 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24262 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24277 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24297 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24323 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24333 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24357 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24370 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24396 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24933 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24939 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24941 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24960 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25018 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25022 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25028 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25036 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25048 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25254 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25257 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25260 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25261 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25262 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25288 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25295 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25307 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25316 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25336 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25359 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25365 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25369 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25388 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25426 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25470 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25504 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25506 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25507 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25513 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25515 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25527 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25540 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25552 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25563 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25582 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25595 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25617 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25624 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25636 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25641 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25686 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25714 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25729 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25766 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25834 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26054 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26079 | 14 | — | 0380-user-definitions.js |
| noteNames | 26094 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26113 | 8 | — | 0380-user-definitions.js |
| noArgument | 26122 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26123 | 27 | — | 0380-user-definitions.js |
| renameDef | 26154 | 9 | — | 0380-user-definitions.js |
| defsNow | 26164 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26170 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26186 | 1 | — | 0380-user-definitions.js |
| openDefs | 26187 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26333 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26341 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26360 | 9 | — | 0390-exchange-rates.js |
| openRates | 26369 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26403 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26413 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26414 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26423 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26434 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26444 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26488 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26509 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26521 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26534 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26547 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26548 | 28 | — | 0400-history-search-selection.js |
| selKey | 26581 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26582 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26606 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26631 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26639 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26668 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26676 | 12 | — | 0400-history-search-selection.js |
| selMore | 26688 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26761 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26766 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26778 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26779 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26795 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26804 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26829 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26854 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26868 | 7 | — | 0410-memory-keys.js |
| showMemory | 26875 | 10 | — | 0410-memory-keys.js |
| memOp | 26891 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26908 | 3 | — | 0410-memory-keys.js |
| memAdd | 26913 | 23 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26975 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26980 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26997 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27007 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27013 | 5 | — | 0420-what-is-new.js |
| closeNews | 27020 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27021 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27072 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27095 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27096 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27099 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27110 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27112 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27141 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27151 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27156 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27165 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27215 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27217 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27233 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27242 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27251 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27269 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27291 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27309 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27318 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27335 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27338 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27344 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27353 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27363 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27374 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27398 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27419 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27420 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27434 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27440 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27446 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27461 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27565 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27572 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27600 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27606 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27615 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27622 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27629 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27631 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27637 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27642 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27647 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27648 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27649 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27658 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27663 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27674 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27681 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27705 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27708 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27725 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27756 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27763 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27766 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27769 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27773 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27784 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27803 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28022 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28040 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28042 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28050 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28053 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28062 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28069 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28076 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28104 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28105 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28109 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28121 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28135 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28197 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28230 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28318 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28331 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28364 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28428 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28430 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28468 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28475 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28477 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28480 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28480 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28484 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28487 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28491 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28491 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28493 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28494 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28495 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28497 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28499 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28512 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28516 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28517 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28521 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28580 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28590 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28600 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28698 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28772 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28821 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28895 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28935 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28941 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28999 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29006 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29008 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29028 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29029 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29030 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29032 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29035 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29036 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29082 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29097 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29101 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29107 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29113 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29159 | 1 | — | 0450-conversion.js |
| fuelFrom | 29160 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29163 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29182 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29184 | 5 | — | 0460-statistics-1.js |
| statNum | 29190 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29205 | 5 | — | 0460-statistics-1.js |
| statVal | 29214 | 4 | — | 0460-statistics-1.js |
| statPlain | 29226 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29237 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29249 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29261 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29274 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29281 | 4 | — | 0460-statistics-1.js |
| statMedian | 29291 | 1 | — | 0460-statistics-1.js |
| statSum | 29295 | 5 | — | 0460-statistics-1.js |
| statOne | 29301 | 17 | — | 0460-statistics-1.js |
| allSame | 29321 | 1 | — | 0460-statistics-1.js |
| statLine | 29324 | 17 | — | 0460-statistics-1.js |
| statR2 | 29343 | 10 | — | 0460-statistics-1.js |
| statModels | 29354 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29471 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29484 | 21 | — | 0460-statistics-1.js |
| slipKey | 29533 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29535 | 155 | — | 0460-statistics-1.js |
| importDecode | 29705 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29722 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29743 | 7 | — | 0460-statistics-1.js |
| importParse | 29751 | 33 | — | 0460-statistics-1.js |
| importFailText | 29784 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29795 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29810 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29885 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29909 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29915 | 2 | — | 0460-statistics-1.js |
| noteWord | 29919 | 1 | — | 0460-statistics-1.js |
| noteUses | 29921 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29935 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30609 | 9 | — | 0460-statistics-1.js |
| DISTS | 30619 | 7 | — | 0460-statistics-1.js |
| distCheck | 30628 | 7 | — | 0460-statistics-1.js |
| distPdf | 30636 | 14 | — | 0460-statistics-1.js |
| distMoments | 30671 | 7 | — | 0470-statistics-2.js |
| distRange | 30678 | 8 | — | 0470-statistics-2.js |
| distExpr | 30692 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30709 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30752 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30780 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30796 | 8 | — | 0470-statistics-2.js |
| tickNum | 30804 | 1 | — | 0470-statistics-2.js |
| binStep | 30808 | 10 | — | 0470-statistics-2.js |
| statPoly | 30819 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30840 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30842 | 1 | — | 0470-statistics-2.js |
| statsNow | 30848 | 1 | — | 0470-statistics-2.js |
| statsWith | 30855 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30867 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30890 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30904 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31642 | 5 | — | 0470-statistics-2.js |
| convertPane | 31649 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31656 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32068 | 1 | — | 0480-tools-1.js |
| toolMatches | 32069 | 6 | — | 0480-tools-1.js |
| toolTexts | 32080 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32093 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32102 | 4 | — | 0480-tools-1.js |
| toolMoment | 32111 | 1 | — | 0480-tools-1.js |
| toolCopy | 32112 | 1 | — | 0480-tools-1.js |
| toolKeep | 32113 | 1 | — | 0480-tools-1.js |
| toolMemo | 32115 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32116 | 1 | — | 0480-tools-1.js |
| itApi | 32117 | 8 | — | 0480-tools-1.js |
| loadCAD | 32126 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32132 | 4 | — | 0480-tools-1.js |
| cadApi | 32136 | 12 | — | 0480-tools-1.js |
| openCAD | 32148 | 4 | — | 0480-tools-1.js |
| pickCad | 32154 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32179 | 8 | — | 0480-tools-1.js |
| cadArrived | 32187 | 26 | — | 0480-tools-1.js |
| loadAR | 32214 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32217 | 4 | — | 0480-tools-1.js |
| arApi | 32223 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32230 | 3 | — | 0480-tools-1.js |
| loadTech | 32236 | 4 | — | 0480-tools-1.js |
| jsonOf | 32240 | 1 | — | 0480-tools-1.js |
| techApi | 32241 | 23 | — | 0480-tools-1.js |
| openTech | 32264 | 3 | — | 0480-tools-1.js |
| addToolLine | 32269 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32283 | 1 | — | 0480-tools-1.js |
| itKindOf | 32288 | 15 | — | 0480-tools-1.js |
| itWork | 32303 | 4 | — | 0480-tools-1.js |
| itPreview | 32308 | 8 | — | 0480-tools-1.js |
| itCommit | 32317 | 8 | — | 0480-tools-1.js |
| updateItBand | 32328 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32344 | 3 | — | 0480-tools-1.js |
| useTool | 32347 | 11 | — | 0480-tools-1.js |
| toolRow | 32358 | 5 | — | 0480-tools-1.js |
| openTools | 32363 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32429 | 2 | — | 0480-tools-1.js |
| PV | 32432 | 23 | — | 0480-tools-1.js |
| PHYS | 32457 | 144 | — | 0480-tools-1.js |
| sigDigits | 32602 | 8 | — | 0480-tools-1.js |
| sigRound | 32612 | 13 | — | 0480-tools-1.js |
| unitShow | 32626 | 1 | — | 0480-tools-1.js |
| supNum | 32627 | 1 | — | 0480-tools-1.js |
| unitDim | 32630 | 8 | — | 0480-tools-1.js |
| closedExpr | 32641 | 1 | — | 0480-tools-1.js |
| physValue | 32642 | 15 | — | 0480-tools-1.js |
| physParse | 32658 | 6 | — | 0480-tools-1.js |
| physSolve | 32665 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32706 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 32901 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32902 | 1 | — | 0480-tools-1.js |
| prRng | 32905 | 5 | — | 0480-tools-1.js |
| prGcd | 32910 | 1 | — | 0480-tools-1.js |
| prQ | 32911 | 1 | — | 0480-tools-1.js |
| prQtext | 32912 | 1 | — | 0480-tools-1.js |
| prPoly | 32915 | 9 | — | 0480-tools-1.js |
| prMake | 32925 | 75 | — | 0480-tools-1.js |
| prSteps | 33001 | 1 | — | 0480-tools-1.js |
| prAsk | 33002 | 6 | — | 0480-tools-1.js |
| prAnswer | 33009 | 8 | — | 0480-tools-1.js |
| prParts | 33018 | 7 | — | 0480-tools-1.js |
| prJudge | 33026 | 23 | — | 0480-tools-1.js |
| prHint | 33050 | 11 | — | 0480-tools-1.js |
| prRedo | 33061 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33062 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33063 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33067 | 2 | — | 0480-tools-1.js |
| prIsIT | 33069 | 1 | — | 0480-tools-1.js |
| prSub | 33070 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33071 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33072 | 76 | — | 0480-tools-1.js |
| prAskIT | 33148 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33174 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33186 | 18 | — | 0480-tools-1.js |
| prHintIT | 33205 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33233 | 32 | — | 0480-tools-1.js |
| itGoName | 33381 | 6 | — | 0490-tools-2.js |
| itGo | 33387 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33392 | 23 | — | 0490-tools-2.js |
| openITIndex | 33415 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33429 | 13 | — | 0490-tools-2.js |
| prPrint | 33442 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33452 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33562 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33646 | 1 | — | 0490-tools-2.js |
| cardOf | 33655 | 1 | — | 0490-tools-2.js |
| levelName | 33656 | 1 | — | 0490-tools-2.js |
| openLearn | 33657 | 30 | — | 0490-tools-2.js |
| cardGraph | 33688 | 34 | — | 0490-tools-2.js |
| cardExample | 33726 | 18 | — | 0490-tools-2.js |
| cardSection | 33744 | 1 | — | 0490-tools-2.js |
| symLearned | 33761 | 1 | — | 0490-tools-2.js |
| symDictInto | 33762 | 26 | — | 0490-tools-2.js |
| symExample | 33792 | 7 | — | 0490-tools-2.js |
| symSlider | 33800 | 25 | — | 0490-tools-2.js |
| openSymCard | 33826 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33853 | 33 | — | 0490-tools-2.js |
| openCard | 33887 | 34 | — | 0490-tools-2.js |
| autoArgs | 33922 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33932 | 27 | — | 0490-tools-2.js |
| keyWhere | 33963 | 8 | — | 0490-tools-2.js |
| howShown | 33971 | 1 | — | 0490-tools-2.js |
| howGo | 33972 | 1 | — | 0490-tools-2.js |
| howRow | 33973 | 9 | — | 0490-tools-2.js |
| cardForLine | 33983 | 24 | — | 0490-tools-2.js |
| cardKeys | 34008 | 1 | — | 0490-tools-2.js |
| cardHow | 34013 | 7 | — | 0490-tools-2.js |
| lsE | 34021 | 1 | — | 0490-tools-2.js |
| lsS | 34022 | 1 | — | 0490-tools-2.js |
| ownText | 34024 | 1 | — | 0490-tools-2.js |
| lessonFill | 34035 | 10 | — | 0490-tools-2.js |
| prHow | 34047 | 1 | — | 0490-tools-2.js |
| unitSheet | 34050 | 10 | — | 0490-tools-2.js |
| newestLine | 34063 | 1 | — | 0490-tools-2.js |
| openToolId | 34064 | 1 | — | 0490-tools-2.js |
| open3dTry | 34065 | 7 | — | 0490-tools-2.js |
| needLine | 34072 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34073 | 36 | — | 0490-tools-2.js |
| openAppCard | 34109 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34128 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34133 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34141 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34153 | 8 | — | 0500-lists.js |
| openLists | 34161 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34171 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34238 | 2 | — | 0510-result-actions.js |
| copyActs | 34240 | 1 | — | 0510-result-actions.js |
| valueSheet | 34241 | 6 | — | 0510-result-actions.js |
| resultSheet | 34255 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34268 | 7 | — | 0510-result-actions.js |
| keepResult | 34282 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34456 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34664 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34704 | 1 | — | 0520-settings.js |
| updateChips | 34705 | 14 | — | 0520-settings.js |
| fitBar | 34725 | 8 | — | 0520-settings.js |
| fitEntry | 34747 | 12 | — | 0520-settings.js |
| fieldInSight | 34760 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34770 | 10 | — | 0520-settings.js |
| precisionSheet | 34781 | 14 | — | 0520-settings.js |
| cycle | 34795 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34821 | 5 | — | 0530-about.js |
| shareApp | 34827 | 6 | — | 0530-about.js |
| sendFeedback | 34835 | 9 | — | 0530-about.js |
| openAbout | 34844 | 51 | — | 0530-about.js |
| loadLicenses | 34896 | 10 | — | 0530-about.js |
| openLicenses | 34906 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34936 | 1 | — | 0540-pro.js |
| proPrompt | 34942 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34979 | 5 | — | 0540-pro.js |
| openTerms | 34987 | 1 | — | 0540-pro.js |
| cautionLine | 34993 | 4 | — | 0540-pro.js |
| joinSentences | 34998 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35003 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35015 | 1 | — | 0540-pro.js |
| PRO_LINE | 35017 | 24 | — | 0540-pro.js |
| PRO_INFO | 35042 | 32 | — | 0540-pro.js |
| proFeatures | 35078 | 7 | — | 0540-pro.js |
| proIco | 35108 | 6 | — | 0540-pro.js |
| freeFeatures | 35115 | 6 | — | 0540-pro.js |
| openPro | 35121 | 7 | — | 0540-pro.js |
| proStrip | 35132 | 18 | — | 0540-pro.js |
| fillPro | 35150 | 78 | — | 0540-pro.js |
| buyPro | 35228 | 4 | — | 0540-pro.js |
| restorePro | 35232 | 5 | — | 0540-pro.js |
| proChanged | 35238 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35254 | 30 | — | 0550-export.js |
| plainNumber | 35289 | 4 | — | 0550-export.js |
| clearHistImport | 35301 | 4 | histImport | 0550-export.js |
| importHistory | 35305 | 6 | histImport | 0550-export.js |
| csvContext | 35326 | 6 | — | 0550-export.js |
| readContext | 35332 | 13 | — | 0550-export.js |
| mapSnapshot | 35345 | 1 | — | 0550-export.js |
| fitFormOk | 35350 | 1 | — | 0550-export.js |
| histArith | 35351 | 1 | — | 0550-export.js |
| histValueOk | 35352 | 1 | — | 0550-export.js |
| saysExact | 35355 | 1 | — | 0550-export.js |
| keptValueOk | 35356 | 1 | — | 0550-export.js |
| histDec | 35364 | 1 | — | 0550-export.js |
| histKindCell | 35372 | 1 | — | 0550-export.js |
| histValueCell | 35379 | 1 | — | 0550-export.js |
| histSolFits | 35382 | 9 | — | 0550-export.js |
| histValueFits | 35394 | 21 | — | 0550-export.js |
| histToolFromFile | 35419 | 15 | — | 0550-export.js |
| exprForm | 35438 | 1 | — | 0550-export.js |
| histKeyExpr | 35439 | 1 | — | 0550-export.js |
| histFromComma | 35441 | 7 | — | 0550-export.js |
| histFromFile | 35452 | 6 | — | 0550-export.js |
| histExprFromFile | 35461 | 4 | — | 0550-export.js |
| histMinute | 35467 | 1 | — | 0550-export.js |
| histFileSame | 35480 | 23 | — | 0550-export.js |
| histAnswerKey | 35506 | 6 | — | 0550-export.js |
| histSameLine | 35515 | 2 | — | 0550-export.js |
| renumberRead | 35521 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35536 | 6 | — | 0550-export.js |
| parseHistoryFile | 35543 | 92 | — | 0550-export.js |
| histCsvKey | 35660 | 1 | — | 0550-export.js |
| readHistoryFile | 35669 | 85 | histPinned | 0550-export.js |
| historyFileText | 35758 | 1 | — | 0550-export.js |
| exportHistory | 35761 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35792 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35797 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35805 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35815 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35821 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35830 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35848 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35878 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35901 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35908 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35943 | 7 | — | 0570-back-pause.js |
| resetKeys | 35954 | 5 | — | 0570-back-pause.js |
| resetSheet | 35959 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35984 | 12 | — | 0570-back-pause.js |
| undoReady | 35998 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36002 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36004 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36007 | 7 | — | 0570-back-pause.js |
| resetAll | 36014 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36044 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36053 | 23 | — | 0570-back-pause.js |
| defsOf | 36076 | 1 | — | 0570-back-pause.js |
| namesGone | 36078 | 10 | — | 0570-back-pause.js |
| putBackLater | 36091 | 7 | — | 0570-back-pause.js |
| lostSheet | 36100 | 10 | — | 0570-back-pause.js |
| resetUndo | 36110 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36171 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36180 | 4 | — | 0570-back-pause.js |
| plainObj | 36184 | 1 | — | 0570-back-pause.js |
| keptInner | 36186 | 1 | — | 0570-back-pause.js |
| nameOk | 36188 | 1 | — | 0570-back-pause.js |
| textOk | 36189 | 1 | — | 0570-back-pause.js |
| defVarOk | 36190 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36191 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36194 | 2 | — | 0570-back-pause.js |
| backupValue | 36197 | 57 | — | 0570-back-pause.js |
| backupCheck | 36257 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36306 | 4 | — | 0570-back-pause.js |
| utf8Size | 36331 | 10 | — | 0570-back-pause.js |
| megabytes | 36341 | 1 | — | 0570-back-pause.js |
| groupedInt | 36342 | 1 | — | 0570-back-pause.js |
| backupOver | 36344 | 35 | — | 0570-back-pause.js |
| backupData | 36380 | 24 | — | 0570-back-pause.js |
| backupExport | 36404 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36441 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36455 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36473 | 13 | — | 0570-back-pause.js |
| backupArrived | 36487 | 7 | — | 0570-back-pause.js |
| backupSheet | 36495 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36525 | 1 | — | 0570-back-pause.js |
| defineEach | 36527 | 13 | — | 0570-back-pause.js |
| backupApply | 36540 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36591 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36592 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36625 | 3 | — | 0580-boot.js |
| activeSkin | 36628 | 1 | — | 0580-boot.js |
| skinFace | 36630 | 6 | — | 0580-boot.js |
| openSettingAt | 36637 | 8 | — | 0580-boot.js |
| openThemes | 36646 | 5 | — | 0580-boot.js |
| closeSkinTip | 36656 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36657 | 21 | skinTip | 0580-boot.js |
| tellBars | 36681 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36691 | 7 | — | 0580-boot.js |
| addKeyHint | 36699 | 4 | — | 0580-boot.js |
| syncKeyHints | 36703 | 6 | — | 0580-boot.js |
| fitKeyHints | 36711 | 13 | — | 0580-boot.js |
| applyTheme | 36725 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36756 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36780 | 20 | — | 0580-boot.js |
| chooseLanguage | 36803 | 5 | — | 0580-boot.js |
| langAutoLabel | 36809 | 5 | — | 0580-boot.js |
| langAutoNote | 36814 | 1 | — | 0580-boot.js |
| setLanguage | 36815 | 25 | — | 0580-boot.js |
| boot | 36864 | 29 | — | 0580-boot.js |
| startupMark | 36898 | 8 | — | 0580-boot.js |
| startEngine | 36906 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
