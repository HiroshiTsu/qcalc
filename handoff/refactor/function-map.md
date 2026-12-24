# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,961、ページの関数の一番上の関数 1,644、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23007 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30902 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29933 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24394 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5173 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22751 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25832 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27801 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34454 | 208 | settings | 0520-settings.js |
| openPlot | 13638 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31654 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16561 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25046 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21837 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32704 | 187 | tools | 0480-tools-1.js |
| openWhole | 8975 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19155 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20830 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19921 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16784 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21629 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11345 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29533 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26185 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32455 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16304 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17347 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4648 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16056 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14336 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11513 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1790 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2781 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28035 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10705 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1797 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2286 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2522 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26357 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8098 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2746 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26485 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29806 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1794 | 48 | 2 | keepLine, releaseKept |
| histSel | 1772 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1799 | 7 | 2 | liveCell, liveCellOff |
| page | 2081 | 7 | 2 | setPage, settingsChanged |
| sugData | 12462 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1774 | 5 | 2 | memAdd, memOp |
| backupTip | 36588 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1772 | 4 | 2 | closeNews, showNews |
| fromBand | 1800 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5139 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5139 | 3 | 2 | commit, commitWork |
| skinTip | 36653 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1772 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1799 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1870 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1798 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5139 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11896 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12462 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35296 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3424 | 11 | 1 | startEngine |
| ansNos | 1652 | 10 | 1 | setAnsNos |
| PRO | 1200 | 6 | 1 | proChanged |
| keysFolded | 2330 | 6 | 1 | foldKeys |
| dualKeys | 2286 | 5 | 1 | applyDualKeys |
| histTouching | 1813 | 4 | 1 | histTouchEnd |
| rpnKeys | 2241 | 4 | 1 | buildKeypad |
| digitsSeen | 27239 | 4 | 1 | digitsMark |
| histReveal | 1803 | 3 | 1 | revealHistLine |
| pinch | 1930 | 3 | 1 | bindPinch |
| engineName | 34809 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1798 | 2 | 1 | showPreview |
| progEl | 2458 | 2 | 1 | progBand |
| previewTimer | 3424 | 2 | 1 | exprChanged |
| busyTimer | 5139 | 2 | 1 | commitWork |
| flashTimer | 5459 | 2 | 1 | flashRecorded |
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
| digitSpaces | 1105 | 25 | — | 0050-number-format.js |
| groupedRun | 1133 | 11 | — | 0050-number-format.js |
| barsProblem | 1147 | 5 | — | 0050-number-format.js |
| formatProblem | 1153 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1201 | 8 | — | 0060-pro.js |
| proOffered | 1209 | 1 | — | 0060-pro.js |
| hasPro | 1210 | 1 | — | 0060-pro.js |
| proGate | 1281 | 6 | — | 0060-pro.js |
| maxPrecision | 1287 | 1 | — | 0060-pro.js |
| try3dLeft | 1297 | 4 | — | 0060-pro.js |
| can3d | 1301 | 1 | — | 0060-pro.js |
| may3d | 1303 | 1 | — | 0060-pro.js |
| open3dOk | 1305 | 6 | — | 0060-pro.js |
| startTry3d | 1311 | 6 | — | 0060-pro.js |
| endTry3d | 1318 | 7 | — | 0060-pro.js |
| showTry3d | 1325 | 1 | — | 0060-pro.js |
| trycadLeft | 1330 | 1 | — | 0060-pro.js |
| trycadMark | 1334 | 1 | — | 0060-pro.js |
| trycadWasOn | 1335 | 1 | — | 0060-pro.js |
| cadOk | 1336 | 12 | — | 0060-pro.js |
| endTrycad | 1348 | 6 | — | 0060-pro.js |
| left3d | 1356 | 6 | — | 0060-pro.js |
| reviewApi | 1386 | 4 | — | 0060-pro.js |
| reviewRec | 1390 | 1 | — | 0060-pro.js |
| installTime | 1398 | 6 | — | 0060-pro.js |
| reviewWhy | 1405 | 22 | — | 0060-pro.js |
| reviewMoment | 1428 | 6 | — | 0060-pro.js |
| askReview | 1434 | 6 | — | 0060-pro.js |
| reviewNote | 1440 | 1 | — | 0060-pro.js |
| noteUse | 1446 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1451 | 9 | — | 0060-pro.js |
| reviewDone | 1461 | 7 | — | 0060-pro.js |
| decimalsOnly | 1475 | 1 | — | 0060-pro.js |
| optsFor | 1476 | 4 | — | 0060-pro.js |
| addNotes | 1483 | 4 | — | 0060-pro.js |
| exactBeside | 1490 | 4 | — | 0060-pro.js |
| plainerForms | 1494 | 17 | — | 0060-pro.js |
| engineOpts | 1511 | 7 | — | 0060-pro.js |
| timeLimit | 1541 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1559 | 14 | — | 0070-history.js |
| histLineCheck | 1599 | 16 | — | 0070-history.js |
| validAnsNo | 1615 | 1 | — | 0070-history.js |
| histNoOf | 1633 | 1 | — | 0070-history.js |
| numberLines | 1636 | 6 | histNo | 0070-history.js |
| ansSkip | 1651 | 1 | — | 0070-history.js |
| setAnsNos | 1660 | 4 | ansNos | 0070-history.js |
| ansOf | 1666 | 13 | — | 0070-history.js |
| ansFollowHistory | 1681 | 9 | — | 0070-history.js |
| ansOfNow | 1691 | 7 | — | 0070-history.js |
| keepAsAns | 1700 | 15 | — | 0070-history.js |
| ansNowIndex | 1716 | 6 | — | 0070-history.js |
| ansNowAt | 1723 | 6 | — | 0070-history.js |
| toAsk | 1744 | 1 | — | 0070-history.js |
| askUses | 1745 | 16 | — | 0070-history.js |
| saveHistoryNow | 1762 | 1 | — | 0070-history.js |
| trimHistory | 1765 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1824 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1830 | 1 | — | 0080-elements-1.js |
| histUser | 1831 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1832 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1858 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1873 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1884 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1906 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1912 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1931 | 1 | — | 0080-elements-1.js |
| pinchApply | 1934 | 9 | — | 0080-elements-1.js |
| freezeLong | 1947 | 9 | — | 0080-elements-1.js |
| thawLong | 1956 | 1 | — | 0080-elements-1.js |
| bindPinch | 1957 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2067 | 1 | — | 0080-elements-1.js |
| makeKey | 2106 | 45 | — | 0080-elements-1.js |
| bindPress | 2154 | 26 | — | 0080-elements-1.js |
| openVarPop | 2183 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2197 | 1 | — | 0080-elements-1.js |
| symPage | 2201 | 23 | — | 0080-elements-1.js |
| symFields | 2225 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2242 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2288 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2311 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2312 | 12 | — | 0080-elements-1.js |
| foldKeys | 2331 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2347 | 35 | — | 0080-elements-1.js |
| setPage | 2382 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2395 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2408 | 9 | — | 0080-elements-1.js |
| progOn | 2428 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2429 | 4 | — | 0080-elements-1.js |
| progType | 2434 | 7 | — | 0080-elements-1.js |
| progInt | 2442 | 5 | — | 0080-elements-1.js |
| progParts | 2447 | 11 | — | 0080-elements-1.js |
| progBand | 2459 | 10 | progEl | 0080-elements-1.js |
| progSave | 2469 | 1 | — | 0080-elements-1.js |
| rpnClean | 2485 | 10 | — | 0080-elements-1.js |
| rpnItem | 2496 | 8 | — | 0080-elements-1.js |
| rpnLine | 2505 | 1 | — | 0080-elements-1.js |
| rpnFill | 2507 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2514 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2521 | 1 | — | 0080-elements-1.js |
| rpnSave | 2523 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2524 | 1 | — | 0080-elements-1.js |
| rpnKey | 2528 | 7 | — | 0080-elements-1.js |
| rpnArg | 2538 | 14 | — | 0080-elements-1.js |
| rpnWork | 2555 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2565 | 1 | — | 0080-elements-1.js |
| rpnTake | 2566 | 15 | — | 0080-elements-1.js |
| rpnOp | 2581 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2606 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2617 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2628 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2634 | 7 | — | 0080-elements-1.js |
| rpnShown | 2645 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2658 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2689 | 6 | — | 0080-elements-1.js |
| progRefresh | 2696 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2701 | 37 | — | 0080-elements-1.js |
| offerUndo | 2747 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2752 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2770 | 8 | — | 0080-elements-1.js |
| tgt | 2782 | 1 | — | 0080-elements-1.js |
| targetChanged | 2783 | 1 | — | 0080-elements-1.js |
| boxSelected | 2785 | 1 | — | 0080-elements-1.js |
| insert | 2786 | 32 | — | 0080-elements-1.js |
| naturalKey | 2823 | 17 | — | 0080-elements-1.js |
| naturalMove | 2842 | 11 | — | 0080-elements-1.js |
| mlOn | 2860 | 1 | — | 0080-elements-1.js |
| mlSetup | 2871 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2900 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2902 | 1 | — | 0080-elements-1.js |
| mlFromField | 2905 | 12 | — | 0080-elements-1.js |
| mlChanged | 2918 | 12 | — | 0080-elements-1.js |
| mlWords | 2931 | 5 | — | 0080-elements-1.js |
| mlTeX | 2941 | 15 | — | 0080-elements-1.js |
| mlInsert | 2957 | 11 | — | 0080-elements-1.js |
| mlAction | 2969 | 9 | — | 0080-elements-1.js |
| action | 2978 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3068 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3186 | 14 | — | 0080-elements-1.js |
| autosize | 3200 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3222 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3229 | 15 | — | 0080-elements-1.js |
| revealX | 3244 | 15 | — | 0080-elements-1.js |
| focusExpr | 3259 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3277 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3317 | 1 | — | 0086-key-modes.js |
| kmParen | 3319 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3325 | 5 | — | 0086-key-modes.js |
| kmPlace | 3332 | 4 | — | 0086-key-modes.js |
| kmBuild | 3336 | 15 | — | 0086-key-modes.js |
| kmSet | 3351 | 4 | — | 0086-key-modes.js |
| kmSync | 3356 | 18 | — | 0086-key-modes.js |
| kmLeave | 3375 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3379 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3397 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3408 | 6 | — | 0090-elements-2.js |
| normalizeField | 3414 | 7 | — | 0090-elements-2.js |
| noteField | 3431 | 9 | — | 0090-elements-2.js |
| stepField | 3440 | 13 | — | 0090-elements-2.js |
| syncTyping | 3455 | 1 | — | 0090-elements-2.js |
| exprChanged | 3456 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3477 | 1 | — | 0090-elements-2.js |
| asRead | 3478 | 1 | — | 0090-elements-2.js |
| treeProblem | 3480 | 17 | — | 0090-elements-2.js |
| isOpen | 3498 | 1 | — | 0090-elements-2.js |
| updateMathView | 3502 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3532 | 8 | — | 0090-elements-2.js |
| mathMarks | 3543 | 9 | — | 0090-elements-2.js |
| naturalSource | 3555 | 8 | — | 0090-elements-2.js |
| revealAt | 3563 | 10 | — | 0090-elements-2.js |
| revealIn | 3574 | 5 | — | 0090-elements-2.js |
| inputNotes | 3611 | 74 | — | 0090-elements-2.js |
| withNotes | 3687 | 10 | — | 0090-elements-2.js |
| previewFor | 3699 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3724 | 9 | — | 0090-elements-2.js |
| previewRefs | 3736 | 9 | — | 0090-elements-2.js |
| runPreview | 3745 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3782 | 16 | — | 0090-elements-2.js |
| shownText | 3799 | 6 | — | 0090-elements-2.js |
| displayResult | 3805 | 6 | — | 0090-elements-2.js |
| copyResultText | 3813 | 5 | — | 0090-elements-2.js |
| latexOf | 3821 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3855 | 20 | — | 0090-elements-2.js |
| ungroupText | 3877 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3883 | 4 | — | 0090-elements-2.js |
| resultText | 3887 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3898 | 40 | — | 0090-elements-2.js |
| supText | 3951 | 1 | — | 0090-elements-2.js |
| topApprox | 3953 | 13 | — | 0090-elements-2.js |
| resultLines | 3967 | 7 | — | 0090-elements-2.js |
| hasUnits | 3975 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3981 | 7 | — | 0090-elements-2.js |
| numberNodes | 3991 | 41 | — | 0090-elements-2.js |
| plainInto | 4033 | 14 | — | 0090-elements-2.js |
| groupText | 4053 | 14 | — | 0090-elements-2.js |
| mathWords | 4071 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4135 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4166 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4203 | 7 | — | 0090-elements-2.js |
| showResult | 4210 | 20 | — | 0090-elements-2.js |
| showReply | 4230 | 1 | — | 0090-elements-2.js |
| fitLines | 4233 | 33 | — | 0090-elements-2.js |
| isMathWord | 4269 | 1 | — | 0090-elements-2.js |
| mathResult | 4272 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4412 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4413 | 6 | — | 0090-elements-2.js |
| localMessage | 4419 | 13 | — | 0090-elements-2.js |
| sayable | 4440 | 1 | — | 0090-elements-2.js |
| POLE | 4441 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4442 | 1 | — | 0090-elements-2.js |
| typedCall | 4444 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4448 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4459 | 1 | — | 0100-giac-1.js |
| casKind | 4463 | 4 | — | 0100-giac-1.js |
| lateReply | 4467 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4469 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4480 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4481 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4491 | 7 | — | 0100-giac-1.js |
| casHint | 4499 | 13 | — | 0100-giac-1.js |
| casLoad | 4515 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4519 | 9 | — | 0100-giac-1.js |
| casFailText | 4530 | 1 | — | 0100-giac-1.js |
| casPlain | 4537 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4538 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4543 | 6 | — | 0100-giac-1.js |
| casChecks | 4552 | 1 | — | 0100-giac-1.js |
| casSame | 4553 | 1 | — | 0100-giac-1.js |
| casClose | 4553 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4554 | 1 | — | 0100-giac-1.js |
| casCheck | 4554 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4561 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4591 | 21 | — | 0100-giac-1.js |
| casAngled | 4617 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4623 | 12 | — | 0100-giac-1.js |
| casSigned | 4638 | 9 | — | 0100-giac-1.js |
| casTry | 4648 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4794 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4817 | 64 | — | 0100-giac-1.js |
| whyNone | 4882 | 6 | — | 0100-giac-1.js |
| topArgs | 4889 | 10 | — | 0100-giac-1.js |
| orderNote | 4901 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4904 | 1 | — | 0100-giac-1.js |
| engineForm | 4905 | 1 | — | 0100-giac-1.js |
| exactAgain | 4916 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4927 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4965 | 15 | — | 0100-giac-1.js |
| quantityName | 4980 | 1 | — | 0100-giac-1.js |
| dimText | 4982 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4994 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4999 | 25 | — | 0100-giac-1.js |
| showPreview | 5032 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5044 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5045 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5046 | 36 | — | 0100-giac-1.js |
| inchHint | 5085 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5096 | 1 | — | 0100-giac-1.js |
| symbolNote | 5099 | 21 | — | 0100-giac-1.js |
| inchNote | 5120 | 11 | — | 0100-giac-1.js |
| cutMessage | 5132 | 6 | — | 0100-giac-1.js |
| commit | 5154 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5170 | 3 | — | 0100-giac-1.js |
| commitWork | 5173 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5453 | 1 | — | 0100-giac-1.js |
| keptStale | 5454 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5456 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5460 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5467 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5513 | 19 | — | 0100-giac-1.js |
| releaseKept | 5534 | 31 | kept | 0100-giac-1.js |
| keptCut | 5571 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5622 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5647 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5657 | 16 | — | 0100-giac-1.js |
| definitionMade | 5673 | 24 | — | 0100-giac-1.js |
| setInput | 5697 | 11 | — | 0100-giac-1.js |
| hasAns | 5714 | 1 | — | 0110-giac-2.js |
| ansResolved | 5715 | 14 | — | 0110-giac-2.js |
| ansAgain | 5734 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5758 | 7 | — | 0110-giac-2.js |
| announce | 5790 | 7 | — | 0110-giac-2.js |
| formBoxes | 5823 | 1 | — | 0110-giac-2.js |
| cfRow | 5825 | 1 | — | 0110-giac-2.js |
| cfCol | 5826 | 1 | — | 0110-giac-2.js |
| cfOp | 5827 | 1 | — | 0110-giac-2.js |
| cfBig | 5828 | 1 | — | 0110-giac-2.js |
| cfT | 5829 | 1 | — | 0110-giac-2.js |
| cfLbl | 5830 | 1 | — | 0110-giac-2.js |
| textWidth | 5930 | 1 | — | 0110-giac-2.js |
| cfTeX | 5932 | 1 | — | 0110-giac-2.js |
| renderTeX | 5933 | 4 | — | 0110-giac-2.js |
| scanBox | 5941 | 11 | — | 0110-giac-2.js |
| boxText | 5953 | 5 | — | 0110-giac-2.js |
| asUnknown | 5961 | 5 | — | 0110-giac-2.js |
| formUnknown | 5969 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5971 | 9 | — | 0110-giac-2.js |
| formVar | 5981 | 5 | — | 0110-giac-2.js |
| formValue | 5986 | 10 | — | 0110-giac-2.js |
| eqNames | 5997 | 4 | — | 0110-giac-2.js |
| countEq | 6001 | 1 | — | 0110-giac-2.js |
| formProblems | 6003 | 36 | — | 0110-giac-2.js |
| formMissing | 6040 | 9 | — | 0110-giac-2.js |
| openForm | 6050 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6173 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6235 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6259 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6309 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6313 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6348 | 7 | — | 0110-giac-2.js |
| showCellPos | 6355 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6360 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6389 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6399 | 1 | — | 0110-giac-2.js |
| buildEquations | 6400 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6434 | 2 | — | 0110-giac-2.js |
| removeEquation | 6436 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6447 | 6 | — | 0110-giac-2.js |
| eqSide | 6454 | 5 | — | 0110-giac-2.js |
| solveExpr | 6459 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6473 | 4 | — | 0110-giac-2.js |
| closeForm | 6477 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6489 | 4 | — | 0110-giac-2.js |
| focusBox | 6496 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6505 | 11 | — | 0110-giac-2.js |
| formEnter | 6519 | 17 | — | 0110-giac-2.js |
| formChanged | 6536 | 68 | — | 0110-giac-2.js |
| revealResult | 6608 | 14 | — | 0110-giac-2.js |
| formInsert | 6623 | 17 | — | 0110-giac-2.js |
| formCalculate | 6640 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6673 | 8 | — | 0110-giac-2.js |
| formRestore | 6681 | 8 | — | 0110-giac-2.js |
| formRemember | 6690 | 19 | — | 0110-giac-2.js |
| keepDraft | 6712 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6717 | 5 | — | 0110-giac-2.js |
| formStep | 6723 | 14 | — | 0110-giac-2.js |
| formClear | 6737 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6748 | 23 | — | 0110-giac-2.js |
| matrixCells | 6772 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6782 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6795 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6812 | 11 | — | 0110-giac-2.js |
| pasteValue | 6825 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6833 | 10 | — | 0110-giac-2.js |
| pastedValues | 6844 | 12 | — | 0110-giac-2.js |
| pasteText | 6858 | 6 | — | 0110-giac-2.js |
| clipApi | 6867 | 1 | — | 0110-giac-2.js |
| clipShow | 6870 | 4 | — | 0110-giac-2.js |
| clipLook | 6874 | 8 | — | 0110-giac-2.js |
| clipPaste | 6882 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6895 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6962 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6971 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7000 | 27 | — | 0110-giac-2.js |
| parseBlock | 7027 | 17 | — | 0110-giac-2.js |
| formPaste | 7044 | 42 | — | 0110-giac-2.js |
| splitTop | 7088 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7099 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7142 | 9 | — | 0110-giac-2.js |
| hasX | 7157 | 1 | — | 0110-giac-2.js |
| r6 | 7158 | 1 | — | 0110-giac-2.js |
| eqVars | 7159 | 4 | — | 0110-giac-2.js |
| formGraphable | 7163 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7183 | 12 | — | 0110-giac-2.js |
| around | 7195 | 1 | — | 0110-giac-2.js |
| pairText | 7196 | 1 | — | 0110-giac-2.js |
| formGraph | 7197 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7281 | 11 | — | 0120-giac-3.js |
| plotSystem | 7293 | 15 | — | 0120-giac-3.js |
| matrixRows | 7319 | 15 | — | 0120-giac-3.js |
| graphRoute | 7334 | 39 | — | 0120-giac-3.js |
| graphOf | 7373 | 23 | — | 0120-giac-3.js |
| graphLabel | 7397 | 2 | — | 0120-giac-3.js |
| plottable | 7404 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7413 | 1 | — | 0120-giac-3.js |
| beforeClose | 7415 | 4 | — | 0120-giac-3.js |
| selectBox | 7421 | 17 | — | 0120-giac-3.js |
| firstPart | 7440 | 1 | — | 0120-giac-3.js |
| referenceParts | 7454 | 1 | — | 0120-giac-3.js |
| referenceText | 7455 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7456 | 1 | — | 0120-giac-3.js |
| lineRefs | 7458 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7459 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7486 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7507 | 20 | — | 0120-giac-3.js |
| putAns | 7530 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7541 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7543 | 1 | — | 0120-giac-3.js |
| hasConstant | 7574 | 4 | — | 0120-giac-3.js |
| rowValue | 7579 | 9 | — | 0120-giac-3.js |
| insertText | 7591 | 1 | — | 0120-giac-3.js |
| wrapValue | 7592 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7595 | 7 | — | 0120-giac-3.js |
| roundHowText | 7603 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7609 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7615 | 1 | — | 0120-giac-3.js |
| sureZeros | 7620 | 5 | — | 0120-giac-3.js |
| farFrom | 7626 | 8 | — | 0120-giac-3.js |
| halfUlp | 7635 | 1 | — | 0120-giac-3.js |
| keptValue | 7643 | 8 | — | 0120-giac-3.js |
| applyUnc | 7653 | 1 | — | 0120-giac-3.js |
| settlePM | 7658 | 1 | — | 0120-giac-3.js |
| settleUnc | 7663 | 22 | — | 0120-giac-3.js |
| pmRight | 7702 | 1 | — | 0120-giac-3.js |
| lossKind | 7703 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7718 | 1 | — | 0120-giac-3.js |
| lossFound | 7722 | 18 | — | 0120-giac-3.js |
| settleLoss | 7742 | 35 | — | 0120-giac-3.js |
| lossPreview | 7779 | 6 | — | 0120-giac-3.js |
| decParts | 7787 | 1 | — | 0120-giac-3.js |
| sigDigits | 7789 | 1 | — | 0120-giac-3.js |
| roundSig | 7791 | 1 | — | 0120-giac-3.js |
| decAgree | 7793 | 1 | — | 0120-giac-3.js |
| curPrecision | 7795 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7799 | 1 | — | 0120-giac-3.js |
| ansBack | 7815 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7833 | 1 | — | 0120-giac-3.js |
| bigGet | 7839 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7842 | 1 | — | 0120-giac-3.js |
| bigTried | 7843 | 1 | — | 0120-giac-3.js |
| hpGet | 7844 | 1 | — | 0120-giac-3.js |
| selUnc | 7848 | 5 | — | 0120-giac-3.js |
| lineUsable | 7854 | 1 | — | 0120-giac-3.js |
| refApprox | 7856 | 6 | — | 0120-giac-3.js |
| refineRefs | 7866 | 36 | — | 0120-giac-3.js |
| askExact | 7908 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7916 | 10 | — | 0120-giac-3.js |
| knowSure | 7928 | 26 | — | 0120-giac-3.js |
| sureRefs | 7955 | 1 | — | 0120-giac-3.js |
| lineAgain | 7961 | 1 | — | 0120-giac-3.js |
| ungrouped | 7962 | 1 | — | 0120-giac-3.js |
| bigExact | 7963 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8004 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8016 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8022 | 4 | — | 0120-giac-3.js |
| insertResult | 8027 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8065 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8074 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8076 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8082 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8083 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8091 | 1 | — | 0120-giac-3.js |
| renderHistory | 8099 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8138 | 4 | — | 0120-giac-3.js |
| drawOlder | 8142 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8157 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8161 | 12 | — | 0120-giac-3.js |
| historyItem | 8174 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8237 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8263 | 16 | — | 0120-giac-3.js |
| oneItems | 8285 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8286 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8287 | 11 | — | 0120-giac-3.js |
| oneLines | 8298 | 14 | — | 0120-giac-3.js |
| edgeFade | 8314 | 6 | — | 0120-giac-3.js |
| fadeSel | 8324 | 1 | — | 0120-giac-3.js |
| fadesIn | 8325 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8338 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8347 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8377 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8428 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8429 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8437 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8472 | 1 | — | 0120-giac-3.js |
| historyMenu | 8473 | 93 | — | 0120-giac-3.js |
| functionOfX | 8569 | 8 | — | 0120-giac-3.js |
| outerParens | 8578 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8597 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8656 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8666 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8676 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8689 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8693 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8705 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8707 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8720 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8723 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8743 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8749 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8750 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8757 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8787 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8788 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8792 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8810 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8928 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8975 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9161 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9223 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9255 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9276 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10390 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10404 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10407 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10413 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10414 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10431 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10436 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10448 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10458 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10520 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10560 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10689 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10731 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10738 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10739 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10751 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10752 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10753 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10754 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10760 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10786 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10794 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10860 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10902 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10911 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10920 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10929 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10939 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10953 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10969 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10974 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10986 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10987 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10989 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10992 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10998 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11011 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11012 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11014 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11021 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11039 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11050 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11055 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11069 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11085 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 11100 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11101 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11150 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11152 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11195 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11213 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11221 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11242 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11243 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11256 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11272 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11306 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11320 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11327 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11328 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11340 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11345 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11505 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11515 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11533 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11542 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11563 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11569 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11590 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11596 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11606 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11621 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11653 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11658 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11697 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11727 | 4 | — | 0150-a-line-of-the.js |
| layers | 11731 | 17 | — | 0150-a-line-of-the.js |
| panel | 11750 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11795 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11868 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11876 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11897 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11902 | 14 | — | 0160-examples.js |
| runStarter | 11916 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11926 | 1 | — | 0160-examples.js |
| useExample | 12068 | 5 | — | 0160-examples.js |
| openExamples | 12073 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12107 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12147 | 7 | — | 0170-catalogs.js |
| catName | 12191 | 1 | — | 0170-catalogs.js |
| openCatalog | 12310 | 73 | — | 0170-catalogs.js |
| localName | 12388 | 6 | — | 0170-catalogs.js |
| catalogRow | 12394 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12435 | 11 | — | 0170-catalogs.js |
| useItem | 12446 | 5 | — | 0170-catalogs.js |
| unitText | 12488 | 5 | — | 0170-catalogs.js |
| loadSugData | 12493 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12500 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12528 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12544 | 15 | — | 0170-catalogs.js |
| unitsIn | 12561 | 14 | — | 0170-catalogs.js |
| unitNote | 12575 | 1 | — | 0170-catalogs.js |
| conversionChips | 12610 | 13 | — | 0170-catalogs.js |
| nameChips | 12625 | 40 | — | 0170-catalogs.js |
| unitCategory | 12666 | 4 | — | 0170-catalogs.js |
| showSuggest | 12670 | 11 | — | 0170-catalogs.js |
| applySuggest | 12682 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12703 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12745 | 62 | — | 0170-catalogs.js |
| argContext | 12813 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12831 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12867 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12895 | 1 | — | 0180-plot.js |
| topParts | 12897 | 12 | — | 0180-plot.js |
| topEquals | 12910 | 9 | — | 0180-plot.js |
| polarText | 12920 | 1 | — | 0180-plot.js |
| lineItems | 12922 | 28 | — | 0180-plot.js |
| equal2dKey | 12954 | 1 | — | 0180-plot.js |
| equal2dFor | 12955 | 9 | — | 0180-plot.js |
| plotItems | 12964 | 7 | — | 0180-plot.js |
| itemDefines | 12974 | 1 | — | 0180-plot.js |
| boxKind | 12989 | 1 | — | 0180-plot.js |
| tRange | 12991 | 1 | — | 0180-plot.js |
| sampleCurve | 12993 | 27 | — | 0180-plot.js |
| marchCells | 13022 | 48 | — | 0180-plot.js |
| gridAxis | 13070 | 1 | — | 0180-plot.js |
| computeImplicit | 13072 | 50 | — | 0180-plot.js |
| implicitWindow | 13123 | 8 | — | 0180-plot.js |
| shownExpr | 13134 | 1 | — | 0180-plot.js |
| setItems | 13135 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13175 | 1 | — | 0190-sliders.js |
| sliderLetters | 13177 | 10 | — | 0190-sliders.js |
| withSliders | 13188 | 4 | — | 0190-sliders.js |
| sliderOf | 13195 | 9 | — | 0190-sliders.js |
| sliderSet | 13204 | 5 | — | 0190-sliders.js |
| sliderValues | 13209 | 5 | — | 0190-sliders.js |
| sliderShown | 13214 | 1 | — | 0190-sliders.js |
| sliderBox | 13217 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13345 | 22 | — | 0190-sliders.js |
| sliderGif | 13369 | 39 | — | 0190-sliders.js |
| frameWithBand | 13409 | 12 | — | 0190-sliders.js |
| closedCurve | 13423 | 6 | — | 0190-sliders.js |
| selfCrossings | 13435 | 35 | — | 0190-sliders.js |
| crossesItself | 13470 | 38 | — | 0190-sliders.js |
| overlapShare | 13511 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13547 | 1 | — | 0190-sliders.js |
| curveValue | 13548 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13564 | 23 | — | 0190-sliders.js |
| computeCurves | 13587 | 12 | — | 0190-sliders.js |
| curvesBox | 13600 | 8 | — | 0190-sliders.js |
| drawCurves | 13608 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13628 | 10 | — | 0190-sliders.js |
| openPlot | 13638 | 207 | — | 0190-sliders.js |
| openPlotWith | 13853 | 30 | — | 0190-sliders.js |
| askEngine | 13888 | 4 | — | 0190-sliders.js |
| askNumber | 13897 | 4 | — | 0190-sliders.js |
| askText | 13903 | 1 | — | 0190-sliders.js |
| withoutC | 13907 | 8 | — | 0190-sliders.js |
| applyPending | 13916 | 45 | — | 0190-sliders.js |
| compute | 13961 | 98 | — | 0190-sliders.js |
| autoView | 14059 | 50 | — | 0190-sliders.js |
| ctlRoom | 14110 | 4 | — | 0190-sliders.js |
| withoutRoom | 14115 | 5 | — | 0190-sliders.js |
| gifRoom | 14121 | 5 | — | 0190-sliders.js |
| niceStep | 14126 | 6 | — | 0190-sliders.js |
| fmt | 14133 | 7 | — | 0190-sliders.js |
| gridValues | 14142 | 8 | — | 0190-sliders.js |
| viewOk | 14151 | 4 | — | 0190-sliders.js |
| draw | 14155 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14266 | 27 | — | 0190-sliders.js |
| shortValue | 14295 | 10 | — | 0190-sliders.js |
| zoom | 14305 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14336 | 134 | — | 0190-sliders.js |
| showPoint | 14470 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14496 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14544 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14545 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14550 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14566 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14570 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14571 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14586 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14615 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14625 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14646 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14698 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14702 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14703 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14705 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14709 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14720 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14731 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14741 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14767 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14783 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14804 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14811 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14818 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14837 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14855 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14857 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14870 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14899 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14904 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14917 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14925 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14927 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14947 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14970 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14976 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14983 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15002 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15033 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15045 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15058 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15060 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15065 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15071 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15072 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15074 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15075 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15082 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15093 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15121 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15189 | 62 | — | 0230-area.js |
| syncAreaBox | 15252 | 8 | — | 0230-area.js |
| setAreaOpen | 15262 | 11 | — | 0230-area.js |
| revToggled | 15275 | 11 | — | 0230-area.js |
| revFailed | 15294 | 6 | — | 0230-area.js |
| revLit | 15300 | 1 | — | 0230-area.js |
| revTo3d | 15301 | 25 | — | 0230-area.js |
| revHint | 15328 | 13 | — | 0230-area.js |
| revReady | 15343 | 7 | — | 0230-area.js |
| buildShapes | 15354 | 27 | — | 0230-area.js |
| buildShapes2d | 15381 | 1 | — | 0230-area.js |
| drawShape2d | 15384 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15396 | 23 | — | 0230-area.js |
| areaG | 15419 | 1 | — | 0230-area.js |
| areaTyped | 15423 | 1 | — | 0230-area.js |
| areaPairChanged | 15424 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15496 | 16 | — | 0230-area.js |
| findCrossings | 15516 | 35 | — | 0230-area.js |
| crossingsOver | 15554 | 12 | — | 0230-area.js |
| niceNumber | 15568 | 14 | — | 0230-area.js |
| short | 15582 | 1 | — | 0230-area.js |
| splitRoots | 15584 | 8 | — | 0230-area.js |
| computeArea | 15595 | 11 | — | 0230-area.js |
| areaNotDrawn | 15607 | 10 | — | 0230-area.js |
| areaKey | 15618 | 4 | — | 0230-area.js |
| showAreaMode | 15622 | 7 | — | 0230-area.js |
| setAreaMode | 15629 | 11 | — | 0230-area.js |
| revealArea | 15641 | 9 | — | 0230-area.js |
| computeAreaOnly | 15651 | 75 | — | 0230-area.js |
| seriesY | 15728 | 11 | — | 0230-area.js |
| drawArea | 15739 | 88 | — | 0230-area.js |
| fmtK | 15828 | 5 | — | 0230-area.js |
| revState | 15834 | 4 | — | 0230-area.js |
| revUndoable | 15838 | 12 | — | 0230-area.js |
| revRestore | 15850 | 7 | — | 0230-area.js |
| revOpen | 15858 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15877 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15878 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15880 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15885 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15897 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15900 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15915 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15949 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15956 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15964 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15985 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15995 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15999 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16054 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16056 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16194 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16221 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16304 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16450 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16482 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16495 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16511 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16512 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16514 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16526 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16539 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16546 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16550 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16561 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16767 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16784 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16949 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16967 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16970 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16994 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17014 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17021 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17046 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17059 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17125 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17238 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17273 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17286 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17316 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17338 | 1 | — | 0260-volume.js |
| shapeTo3d | 17340 | 7 | — | 0260-volume.js |
| buildVolume3d | 17347 | 143 | — | 0260-volume.js |
| volumeAuto | 17492 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17504 | 6 | — | 0260-volume.js |
| drawSphere | 17512 | 26 | — | 0260-volume.js |
| clearVolume | 17539 | 8 | — | 0260-volume.js |
| setVolumeShade | 17549 | 15 | — | 0260-volume.js |
| solidNow | 17572 | 7 | — | 0260-volume.js |
| showSolidValues | 17579 | 17 | — | 0260-volume.js |
| solidRefresh | 17597 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17602 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17609 | 30 | — | 0260-volume.js |
| volumeSetup | 17640 | 10 | — | 0260-volume.js |
| realRegion | 17660 | 10 | — | 0260-volume.js |
| findRealRegion | 17670 | 58 | — | 0260-volume.js |
| signChanges | 17729 | 9 | — | 0260-volume.js |
| polar | 17738 | 1 | — | 0260-volume.js |
| regionExpr | 17741 | 6 | — | 0260-volume.js |
| regionNumeric | 17749 | 10 | — | 0260-volume.js |
| regionDigits | 17760 | 1 | — | 0260-volume.js |
| regionExact | 17766 | 1 | — | 0260-volume.js |
| regionIntegral | 17769 | 9 | — | 0260-volume.js |
| aboutValue | 17779 | 1 | — | 0260-volume.js |
| computeVolume | 17782 | 32 | — | 0260-volume.js |
| encOffer | 17817 | 9 | — | 0260-volume.js |
| computeSurface | 17828 | 64 | — | 0260-volume.js |
| encD | 17915 | 1 | — | 0260-volume.js |
| encGrid | 17917 | 5 | — | 0260-volume.js |
| encParts | 17923 | 22 | — | 0260-volume.js |
| encEdge | 17947 | 14 | — | 0260-volume.js |
| nearSimples | 17962 | 12 | — | 0260-volume.js |
| nearSimple | 17974 | 1 | — | 0260-volume.js |
| shiftSq | 17976 | 1 | — | 0260-volume.js |
| encValues | 17978 | 1 | — | 0260-volume.js |
| encRound | 17980 | 39 | — | 0260-volume.js |
| encRect | 18021 | 33 | — | 0260-volume.js |
| encSum | 18056 | 28 | — | 0260-volume.js |
| encNumeric | 18086 | 6 | — | 0260-volume.js |
| encText | 18093 | 12 | — | 0260-volume.js |
| encExpr | 18107 | 13 | — | 0260-volume.js |
| encIntegral | 18122 | 20 | — | 0260-volume.js |
| encRegion | 18145 | 34 | — | 0260-volume.js |
| computeEnclosed | 18180 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18270 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18271 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18284 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18296 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18317 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18319 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18419 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18492 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18509 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18509 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18511 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18518 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18533 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18541 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18547 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18581 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18591 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18603 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18687 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18693 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18702 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18774 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18776 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18785 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18810 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18841 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18907 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18927 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18940 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18951 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18952 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18958 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19008 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19009 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19015 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19039 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19048 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19079 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19086 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19089 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19096 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19114 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19118 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19142 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19149 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19154 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19155 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19339 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19352 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19402 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19410 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19426 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19460 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19478 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19479 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19486 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19492 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19504 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19509 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19524 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19543 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19564 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19614 | 10 | — | 0290-3d-plot-1.js |
| labText | 19625 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19628 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19629 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19640 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19655 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19660 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19679 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19694 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19723 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19725 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19727 | 1 | — | 0290-3d-plot-1.js |
| digits | 19729 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19739 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19743 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19750 | 29 | — | 0290-3d-plot-1.js |
| digText | 19780 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19789 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19791 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19793 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19797 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19809 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19889 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19898 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19914 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19921 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20094 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20121 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20150 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20171 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20183 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20196 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20209 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20267 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20270 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20299 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20377 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20408 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20449 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20494 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20501 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20507 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20516 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20521 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20527 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20528 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20529 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20533 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20534 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20535 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20543 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20595 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20619 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20676 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20706 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20737 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20761 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20768 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20823 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20830 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21041 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21060 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21103 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21106 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21107 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21109 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21113 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21119 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21234 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21283 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21303 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21438 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21451 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21508 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21629 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21794 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21837 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22037 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22058 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22060 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22071 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22090 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22121 | 1 | — | 0310-3d-plot-3.js |
| pp | 22123 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22126 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22133 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22143 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22150 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22188 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22228 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22236 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22243 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22273 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22275 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22282 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22299 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22313 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22388 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22503 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22573 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22602 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22655 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22680 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22739 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22751 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23003 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23007 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23790 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23803 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23824 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23855 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24075 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24076 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24078 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24087 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24088 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24090 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24093 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24094 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24100 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24111 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24112 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24125 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24158 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24172 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24192 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24215 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24239 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24260 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24275 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24295 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24321 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24331 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24355 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24368 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24394 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24931 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24937 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24939 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24958 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25016 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25020 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25026 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25034 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25046 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25252 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25255 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25258 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25259 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25260 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25286 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25293 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25305 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25314 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25334 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25357 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25363 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25367 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25386 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25424 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25468 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25502 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25504 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25505 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25511 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25513 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25525 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25538 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25550 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25561 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25580 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25593 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25615 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25622 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25634 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25639 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25684 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25712 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25727 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25764 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25832 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26052 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26077 | 14 | — | 0380-user-definitions.js |
| noteNames | 26092 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26111 | 8 | — | 0380-user-definitions.js |
| noArgument | 26120 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26121 | 27 | — | 0380-user-definitions.js |
| renameDef | 26152 | 9 | — | 0380-user-definitions.js |
| defsNow | 26162 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26168 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26184 | 1 | — | 0380-user-definitions.js |
| openDefs | 26185 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26331 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26339 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26358 | 9 | — | 0390-exchange-rates.js |
| openRates | 26367 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26401 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26411 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26412 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26421 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26432 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26442 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26486 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26507 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26519 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26532 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26545 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26546 | 28 | — | 0400-history-search-selection.js |
| selKey | 26579 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26580 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26604 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26629 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26637 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26666 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26674 | 12 | — | 0400-history-search-selection.js |
| selMore | 26686 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26759 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26764 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26776 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26777 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26793 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26802 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26827 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26852 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26866 | 7 | — | 0410-memory-keys.js |
| showMemory | 26873 | 10 | — | 0410-memory-keys.js |
| memOp | 26889 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26906 | 3 | — | 0410-memory-keys.js |
| memAdd | 26911 | 23 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26973 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26978 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26995 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27005 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27011 | 5 | — | 0420-what-is-new.js |
| closeNews | 27018 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27019 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27070 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27093 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27094 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27097 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27108 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27110 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27139 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27149 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27154 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27163 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27213 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27215 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27231 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27240 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27249 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27267 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27289 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27307 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27316 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27333 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27336 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27342 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27351 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27361 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27372 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27396 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27417 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27418 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27432 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27438 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27444 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27459 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27563 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27570 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27598 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27604 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27613 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27620 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27627 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27629 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27635 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27640 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27645 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27646 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27647 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27656 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27661 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27672 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27679 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27703 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27706 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27723 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27754 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27761 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27764 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27767 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27771 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27782 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27801 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28020 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28038 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28040 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28048 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28051 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28060 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28067 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28074 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28102 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28103 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28107 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28119 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28133 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28195 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28228 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28316 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28329 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28362 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28426 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28428 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28466 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28473 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28475 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28476 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28480 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28485 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28489 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28489 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28491 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28492 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28493 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28495 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28497 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28510 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28514 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28515 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28519 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28578 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28588 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28598 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28696 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28770 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28819 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28893 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28933 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28939 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28997 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29004 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29006 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29026 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29027 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29028 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29030 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29033 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29034 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29080 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29095 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29099 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29105 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29111 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29157 | 1 | — | 0450-conversion.js |
| fuelFrom | 29158 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29161 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29180 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29182 | 5 | — | 0460-statistics-1.js |
| statNum | 29188 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29203 | 5 | — | 0460-statistics-1.js |
| statVal | 29212 | 4 | — | 0460-statistics-1.js |
| statPlain | 29224 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29235 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29247 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29259 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29272 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29279 | 4 | — | 0460-statistics-1.js |
| statMedian | 29289 | 1 | — | 0460-statistics-1.js |
| statSum | 29293 | 5 | — | 0460-statistics-1.js |
| statOne | 29299 | 17 | — | 0460-statistics-1.js |
| allSame | 29319 | 1 | — | 0460-statistics-1.js |
| statLine | 29322 | 17 | — | 0460-statistics-1.js |
| statR2 | 29341 | 10 | — | 0460-statistics-1.js |
| statModels | 29352 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29469 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29482 | 21 | — | 0460-statistics-1.js |
| slipKey | 29531 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29533 | 155 | — | 0460-statistics-1.js |
| importDecode | 29703 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29720 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29741 | 7 | — | 0460-statistics-1.js |
| importParse | 29749 | 33 | — | 0460-statistics-1.js |
| importFailText | 29782 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29793 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29808 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29883 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29907 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29913 | 2 | — | 0460-statistics-1.js |
| noteWord | 29917 | 1 | — | 0460-statistics-1.js |
| noteUses | 29919 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29933 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30607 | 9 | — | 0460-statistics-1.js |
| DISTS | 30617 | 7 | — | 0460-statistics-1.js |
| distCheck | 30626 | 7 | — | 0460-statistics-1.js |
| distPdf | 30634 | 14 | — | 0460-statistics-1.js |
| distMoments | 30669 | 7 | — | 0470-statistics-2.js |
| distRange | 30676 | 8 | — | 0470-statistics-2.js |
| distExpr | 30690 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30707 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30750 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30778 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30794 | 8 | — | 0470-statistics-2.js |
| tickNum | 30802 | 1 | — | 0470-statistics-2.js |
| binStep | 30806 | 10 | — | 0470-statistics-2.js |
| statPoly | 30817 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30838 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30840 | 1 | — | 0470-statistics-2.js |
| statsNow | 30846 | 1 | — | 0470-statistics-2.js |
| statsWith | 30853 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30865 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30888 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30902 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31640 | 5 | — | 0470-statistics-2.js |
| convertPane | 31647 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31654 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32066 | 1 | — | 0480-tools-1.js |
| toolMatches | 32067 | 6 | — | 0480-tools-1.js |
| toolTexts | 32078 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32091 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32100 | 4 | — | 0480-tools-1.js |
| toolMoment | 32109 | 1 | — | 0480-tools-1.js |
| toolCopy | 32110 | 1 | — | 0480-tools-1.js |
| toolKeep | 32111 | 1 | — | 0480-tools-1.js |
| toolMemo | 32113 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32114 | 1 | — | 0480-tools-1.js |
| itApi | 32115 | 8 | — | 0480-tools-1.js |
| loadCAD | 32124 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32130 | 4 | — | 0480-tools-1.js |
| cadApi | 32134 | 12 | — | 0480-tools-1.js |
| openCAD | 32146 | 4 | — | 0480-tools-1.js |
| pickCad | 32152 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32177 | 8 | — | 0480-tools-1.js |
| cadArrived | 32185 | 26 | — | 0480-tools-1.js |
| loadAR | 32212 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32215 | 4 | — | 0480-tools-1.js |
| arApi | 32221 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32228 | 3 | — | 0480-tools-1.js |
| loadTech | 32234 | 4 | — | 0480-tools-1.js |
| jsonOf | 32238 | 1 | — | 0480-tools-1.js |
| techApi | 32239 | 23 | — | 0480-tools-1.js |
| openTech | 32262 | 3 | — | 0480-tools-1.js |
| addToolLine | 32267 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32281 | 1 | — | 0480-tools-1.js |
| itKindOf | 32286 | 15 | — | 0480-tools-1.js |
| itWork | 32301 | 4 | — | 0480-tools-1.js |
| itPreview | 32306 | 8 | — | 0480-tools-1.js |
| itCommit | 32315 | 8 | — | 0480-tools-1.js |
| updateItBand | 32326 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32342 | 3 | — | 0480-tools-1.js |
| useTool | 32345 | 11 | — | 0480-tools-1.js |
| toolRow | 32356 | 5 | — | 0480-tools-1.js |
| openTools | 32361 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32427 | 2 | — | 0480-tools-1.js |
| PV | 32430 | 23 | — | 0480-tools-1.js |
| PHYS | 32455 | 144 | — | 0480-tools-1.js |
| sigDigits | 32600 | 8 | — | 0480-tools-1.js |
| sigRound | 32610 | 13 | — | 0480-tools-1.js |
| unitShow | 32624 | 1 | — | 0480-tools-1.js |
| supNum | 32625 | 1 | — | 0480-tools-1.js |
| unitDim | 32628 | 8 | — | 0480-tools-1.js |
| closedExpr | 32639 | 1 | — | 0480-tools-1.js |
| physValue | 32640 | 15 | — | 0480-tools-1.js |
| physParse | 32656 | 6 | — | 0480-tools-1.js |
| physSolve | 32663 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32704 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 32899 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32900 | 1 | — | 0480-tools-1.js |
| prRng | 32903 | 5 | — | 0480-tools-1.js |
| prGcd | 32908 | 1 | — | 0480-tools-1.js |
| prQ | 32909 | 1 | — | 0480-tools-1.js |
| prQtext | 32910 | 1 | — | 0480-tools-1.js |
| prPoly | 32913 | 9 | — | 0480-tools-1.js |
| prMake | 32923 | 75 | — | 0480-tools-1.js |
| prSteps | 32999 | 1 | — | 0480-tools-1.js |
| prAsk | 33000 | 6 | — | 0480-tools-1.js |
| prAnswer | 33007 | 8 | — | 0480-tools-1.js |
| prParts | 33016 | 7 | — | 0480-tools-1.js |
| prJudge | 33024 | 23 | — | 0480-tools-1.js |
| prHint | 33048 | 11 | — | 0480-tools-1.js |
| prRedo | 33059 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33060 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33061 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33065 | 2 | — | 0480-tools-1.js |
| prIsIT | 33067 | 1 | — | 0480-tools-1.js |
| prSub | 33068 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33069 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33070 | 76 | — | 0480-tools-1.js |
| prAskIT | 33146 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33172 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33184 | 18 | — | 0480-tools-1.js |
| prHintIT | 33203 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33231 | 32 | — | 0480-tools-1.js |
| itGoName | 33379 | 6 | — | 0490-tools-2.js |
| itGo | 33385 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33390 | 23 | — | 0490-tools-2.js |
| openITIndex | 33413 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33427 | 13 | — | 0490-tools-2.js |
| prPrint | 33440 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33450 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33560 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33644 | 1 | — | 0490-tools-2.js |
| cardOf | 33653 | 1 | — | 0490-tools-2.js |
| levelName | 33654 | 1 | — | 0490-tools-2.js |
| openLearn | 33655 | 30 | — | 0490-tools-2.js |
| cardGraph | 33686 | 34 | — | 0490-tools-2.js |
| cardExample | 33724 | 18 | — | 0490-tools-2.js |
| cardSection | 33742 | 1 | — | 0490-tools-2.js |
| symLearned | 33759 | 1 | — | 0490-tools-2.js |
| symDictInto | 33760 | 26 | — | 0490-tools-2.js |
| symExample | 33790 | 7 | — | 0490-tools-2.js |
| symSlider | 33798 | 25 | — | 0490-tools-2.js |
| openSymCard | 33824 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33851 | 33 | — | 0490-tools-2.js |
| openCard | 33885 | 34 | — | 0490-tools-2.js |
| autoArgs | 33920 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33930 | 27 | — | 0490-tools-2.js |
| keyWhere | 33961 | 8 | — | 0490-tools-2.js |
| howShown | 33969 | 1 | — | 0490-tools-2.js |
| howGo | 33970 | 1 | — | 0490-tools-2.js |
| howRow | 33971 | 9 | — | 0490-tools-2.js |
| cardForLine | 33981 | 24 | — | 0490-tools-2.js |
| cardKeys | 34006 | 1 | — | 0490-tools-2.js |
| cardHow | 34011 | 7 | — | 0490-tools-2.js |
| lsE | 34019 | 1 | — | 0490-tools-2.js |
| lsS | 34020 | 1 | — | 0490-tools-2.js |
| ownText | 34022 | 1 | — | 0490-tools-2.js |
| lessonFill | 34033 | 10 | — | 0490-tools-2.js |
| prHow | 34045 | 1 | — | 0490-tools-2.js |
| unitSheet | 34048 | 10 | — | 0490-tools-2.js |
| newestLine | 34061 | 1 | — | 0490-tools-2.js |
| openToolId | 34062 | 1 | — | 0490-tools-2.js |
| open3dTry | 34063 | 7 | — | 0490-tools-2.js |
| needLine | 34070 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34071 | 36 | — | 0490-tools-2.js |
| openAppCard | 34107 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34126 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34131 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34139 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34151 | 8 | — | 0500-lists.js |
| openLists | 34159 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34169 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34236 | 2 | — | 0510-result-actions.js |
| copyActs | 34238 | 1 | — | 0510-result-actions.js |
| valueSheet | 34239 | 6 | — | 0510-result-actions.js |
| resultSheet | 34253 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34266 | 7 | — | 0510-result-actions.js |
| keepResult | 34280 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34454 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34662 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34702 | 1 | — | 0520-settings.js |
| updateChips | 34703 | 14 | — | 0520-settings.js |
| fitBar | 34723 | 8 | — | 0520-settings.js |
| fitEntry | 34745 | 12 | — | 0520-settings.js |
| fieldInSight | 34758 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34768 | 10 | — | 0520-settings.js |
| precisionSheet | 34779 | 14 | — | 0520-settings.js |
| cycle | 34793 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34819 | 5 | — | 0530-about.js |
| shareApp | 34825 | 6 | — | 0530-about.js |
| sendFeedback | 34833 | 9 | — | 0530-about.js |
| openAbout | 34842 | 51 | — | 0530-about.js |
| loadLicenses | 34894 | 10 | — | 0530-about.js |
| openLicenses | 34904 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34934 | 1 | — | 0540-pro.js |
| proPrompt | 34940 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34977 | 5 | — | 0540-pro.js |
| openTerms | 34985 | 1 | — | 0540-pro.js |
| cautionLine | 34991 | 4 | — | 0540-pro.js |
| joinSentences | 34996 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35001 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35013 | 1 | — | 0540-pro.js |
| PRO_LINE | 35015 | 24 | — | 0540-pro.js |
| PRO_INFO | 35040 | 32 | — | 0540-pro.js |
| proFeatures | 35076 | 7 | — | 0540-pro.js |
| proIco | 35106 | 6 | — | 0540-pro.js |
| freeFeatures | 35113 | 6 | — | 0540-pro.js |
| openPro | 35119 | 7 | — | 0540-pro.js |
| proStrip | 35130 | 18 | — | 0540-pro.js |
| fillPro | 35148 | 78 | — | 0540-pro.js |
| buyPro | 35226 | 4 | — | 0540-pro.js |
| restorePro | 35230 | 5 | — | 0540-pro.js |
| proChanged | 35236 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35252 | 30 | — | 0550-export.js |
| plainNumber | 35287 | 4 | — | 0550-export.js |
| clearHistImport | 35299 | 4 | histImport | 0550-export.js |
| importHistory | 35303 | 6 | histImport | 0550-export.js |
| csvContext | 35324 | 6 | — | 0550-export.js |
| readContext | 35330 | 13 | — | 0550-export.js |
| mapSnapshot | 35343 | 1 | — | 0550-export.js |
| fitFormOk | 35348 | 1 | — | 0550-export.js |
| histArith | 35349 | 1 | — | 0550-export.js |
| histValueOk | 35350 | 1 | — | 0550-export.js |
| saysExact | 35353 | 1 | — | 0550-export.js |
| keptValueOk | 35354 | 1 | — | 0550-export.js |
| histDec | 35362 | 1 | — | 0550-export.js |
| histKindCell | 35370 | 1 | — | 0550-export.js |
| histValueCell | 35377 | 1 | — | 0550-export.js |
| histSolFits | 35380 | 9 | — | 0550-export.js |
| histValueFits | 35392 | 21 | — | 0550-export.js |
| histToolFromFile | 35417 | 15 | — | 0550-export.js |
| exprForm | 35436 | 1 | — | 0550-export.js |
| histKeyExpr | 35437 | 1 | — | 0550-export.js |
| histFromComma | 35439 | 7 | — | 0550-export.js |
| histFromFile | 35450 | 6 | — | 0550-export.js |
| histExprFromFile | 35459 | 4 | — | 0550-export.js |
| histMinute | 35465 | 1 | — | 0550-export.js |
| histFileSame | 35478 | 23 | — | 0550-export.js |
| histAnswerKey | 35504 | 6 | — | 0550-export.js |
| histSameLine | 35513 | 2 | — | 0550-export.js |
| renumberRead | 35519 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35534 | 6 | — | 0550-export.js |
| parseHistoryFile | 35541 | 92 | — | 0550-export.js |
| histCsvKey | 35658 | 1 | — | 0550-export.js |
| readHistoryFile | 35667 | 85 | histPinned | 0550-export.js |
| historyFileText | 35756 | 1 | — | 0550-export.js |
| exportHistory | 35759 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35790 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35795 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35803 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35813 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35819 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35828 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35846 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35876 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35899 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35906 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35941 | 7 | — | 0570-back-pause.js |
| resetKeys | 35952 | 5 | — | 0570-back-pause.js |
| resetSheet | 35957 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35982 | 12 | — | 0570-back-pause.js |
| undoReady | 35996 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36000 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36002 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36005 | 7 | — | 0570-back-pause.js |
| resetAll | 36012 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36042 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36051 | 23 | — | 0570-back-pause.js |
| defsOf | 36074 | 1 | — | 0570-back-pause.js |
| namesGone | 36076 | 10 | — | 0570-back-pause.js |
| putBackLater | 36089 | 7 | — | 0570-back-pause.js |
| lostSheet | 36098 | 10 | — | 0570-back-pause.js |
| resetUndo | 36108 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36169 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36178 | 4 | — | 0570-back-pause.js |
| plainObj | 36182 | 1 | — | 0570-back-pause.js |
| keptInner | 36184 | 1 | — | 0570-back-pause.js |
| nameOk | 36186 | 1 | — | 0570-back-pause.js |
| textOk | 36187 | 1 | — | 0570-back-pause.js |
| defVarOk | 36188 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36189 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36192 | 2 | — | 0570-back-pause.js |
| backupValue | 36195 | 57 | — | 0570-back-pause.js |
| backupCheck | 36255 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36304 | 4 | — | 0570-back-pause.js |
| utf8Size | 36329 | 10 | — | 0570-back-pause.js |
| megabytes | 36339 | 1 | — | 0570-back-pause.js |
| groupedInt | 36340 | 1 | — | 0570-back-pause.js |
| backupOver | 36342 | 35 | — | 0570-back-pause.js |
| backupData | 36378 | 24 | — | 0570-back-pause.js |
| backupExport | 36402 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36439 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36453 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36471 | 13 | — | 0570-back-pause.js |
| backupArrived | 36485 | 7 | — | 0570-back-pause.js |
| backupSheet | 36493 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36523 | 1 | — | 0570-back-pause.js |
| defineEach | 36525 | 13 | — | 0570-back-pause.js |
| backupApply | 36538 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36589 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36590 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36623 | 3 | — | 0580-boot.js |
| activeSkin | 36626 | 1 | — | 0580-boot.js |
| skinFace | 36628 | 6 | — | 0580-boot.js |
| openSettingAt | 36635 | 8 | — | 0580-boot.js |
| openThemes | 36644 | 5 | — | 0580-boot.js |
| closeSkinTip | 36654 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36655 | 21 | skinTip | 0580-boot.js |
| tellBars | 36679 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36689 | 7 | — | 0580-boot.js |
| addKeyHint | 36697 | 4 | — | 0580-boot.js |
| syncKeyHints | 36701 | 6 | — | 0580-boot.js |
| fitKeyHints | 36709 | 13 | — | 0580-boot.js |
| applyTheme | 36723 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36754 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36778 | 20 | — | 0580-boot.js |
| chooseLanguage | 36801 | 5 | — | 0580-boot.js |
| langAutoLabel | 36807 | 5 | — | 0580-boot.js |
| langAutoNote | 36812 | 1 | — | 0580-boot.js |
| setLanguage | 36813 | 25 | — | 0580-boot.js |
| boot | 36862 | 29 | — | 0580-boot.js |
| startupMark | 36896 | 8 | — | 0580-boot.js |
| startEngine | 36904 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
