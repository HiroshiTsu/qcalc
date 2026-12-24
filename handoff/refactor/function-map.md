# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,994、ページの関数の一番上の関数 1,649、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23034 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30924 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29955 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24421 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5173 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22778 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25859 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27823 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34487 | 208 | settings | 0520-settings.js |
| openPlot | 13665 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31676 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16588 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25073 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21864 | 195 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9000 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32735 | 189 | tools | 0480-tools-1.js |
| build3d | 19182 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20857 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19948 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16811 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21656 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11372 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29555 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26212 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32477 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16331 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17374 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4648 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16083 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14363 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11540 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1790 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2781 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28057 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1634 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10733 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1797 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2286 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2522 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26384 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8123 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2746 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26512 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29828 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1794 | 49 | 2 | keepLine, releaseKept |
| histSel | 1772 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1799 | 7 | 2 | liveCell, liveCellOff |
| page | 2081 | 7 | 2 | setPage, settingsChanged |
| sugData | 12489 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1774 | 5 | 2 | memAdd, memOp |
| backupTip | 36621 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1772 | 4 | 2 | closeNews, showNews |
| fromBand | 1800 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5139 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5139 | 3 | 2 | commit, commitWork |
| skinTip | 36686 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1772 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1799 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1870 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1798 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5139 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11923 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12489 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35329 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 27261 | 4 | 1 | digitsMark |
| histReveal | 1803 | 3 | 1 | revealHistLine |
| pinch | 1930 | 3 | 1 | bindPinch |
| engineName | 34842 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1798 | 2 | 1 | showPreview |
| progEl | 2458 | 2 | 1 | progBand |
| previewTimer | 3424 | 2 | 1 | exprChanged |
| busyTimer | 5139 | 2 | 1 | commitWork |
| flashTimer | 5460 | 2 | 1 | flashRecorded |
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
| commitWork | 5173 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5454 | 1 | — | 0100-giac-1.js |
| keptStale | 5455 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5457 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5461 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5468 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5514 | 19 | — | 0100-giac-1.js |
| releaseKept | 5535 | 31 | kept | 0100-giac-1.js |
| keptCut | 5572 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5623 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5648 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5658 | 16 | — | 0100-giac-1.js |
| definitionMade | 5674 | 24 | — | 0100-giac-1.js |
| setInput | 5698 | 12 | — | 0100-giac-1.js |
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
| matrixExpr | 6362 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6390 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6400 | 1 | — | 0110-giac-2.js |
| buildEquations | 6401 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6435 | 2 | — | 0110-giac-2.js |
| removeEquation | 6437 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6448 | 6 | — | 0110-giac-2.js |
| eqSide | 6455 | 5 | — | 0110-giac-2.js |
| solveExpr | 6460 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6474 | 4 | — | 0110-giac-2.js |
| closeForm | 6478 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6490 | 4 | — | 0110-giac-2.js |
| focusBox | 6497 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6506 | 11 | — | 0110-giac-2.js |
| formEnter | 6520 | 17 | — | 0110-giac-2.js |
| formChanged | 6537 | 68 | — | 0110-giac-2.js |
| revealResult | 6609 | 14 | — | 0110-giac-2.js |
| formInsert | 6624 | 17 | — | 0110-giac-2.js |
| formCalculate | 6641 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6674 | 8 | — | 0110-giac-2.js |
| formRestore | 6682 | 8 | — | 0110-giac-2.js |
| formRemember | 6691 | 19 | — | 0110-giac-2.js |
| keepDraft | 6713 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6718 | 5 | — | 0110-giac-2.js |
| formStep | 6724 | 14 | — | 0110-giac-2.js |
| formClear | 6738 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6749 | 23 | — | 0110-giac-2.js |
| matrixCells | 6773 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6783 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6796 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6813 | 11 | — | 0110-giac-2.js |
| pasteValue | 6826 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6834 | 10 | — | 0110-giac-2.js |
| pastedValues | 6845 | 12 | — | 0110-giac-2.js |
| pasteText | 6859 | 6 | — | 0110-giac-2.js |
| clipApi | 6868 | 1 | — | 0110-giac-2.js |
| clipShow | 6871 | 4 | — | 0110-giac-2.js |
| clipLook | 6875 | 8 | — | 0110-giac-2.js |
| clipPaste | 6883 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6896 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6963 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6972 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7001 | 27 | — | 0110-giac-2.js |
| parseBlock | 7028 | 17 | — | 0110-giac-2.js |
| formPaste | 7045 | 42 | — | 0110-giac-2.js |
| splitTop | 7089 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7100 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7143 | 9 | — | 0110-giac-2.js |
| hasX | 7158 | 1 | — | 0110-giac-2.js |
| r6 | 7159 | 1 | — | 0110-giac-2.js |
| eqVars | 7160 | 4 | — | 0110-giac-2.js |
| formGraphable | 7164 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7184 | 12 | — | 0110-giac-2.js |
| around | 7196 | 1 | — | 0110-giac-2.js |
| pairText | 7197 | 1 | — | 0110-giac-2.js |
| formGraph | 7198 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7282 | 11 | — | 0120-giac-3.js |
| plotSystem | 7294 | 15 | — | 0120-giac-3.js |
| matrixRows | 7320 | 15 | — | 0120-giac-3.js |
| graphRoute | 7335 | 39 | — | 0120-giac-3.js |
| graphOf | 7374 | 23 | — | 0120-giac-3.js |
| graphLabel | 7398 | 2 | — | 0120-giac-3.js |
| plottable | 7405 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7414 | 1 | — | 0120-giac-3.js |
| beforeClose | 7416 | 4 | — | 0120-giac-3.js |
| selectBox | 7422 | 17 | — | 0120-giac-3.js |
| firstPart | 7441 | 1 | — | 0120-giac-3.js |
| referenceParts | 7455 | 1 | — | 0120-giac-3.js |
| referenceText | 7456 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7457 | 1 | — | 0120-giac-3.js |
| lineRefs | 7459 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7460 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7487 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7494 | 20 | — | 0120-giac-3.js |
| putAns | 7518 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7529 | 1 | — | 0120-giac-3.js |
| isOwnName | 7540 | 1 | — | 0120-giac-3.js |
| ansApart | 7541 | 1 | — | 0120-giac-3.js |
| ansFixed | 7542 | 12 | — | 0120-giac-3.js |
| ansNot | 7554 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7568 | 1 | — | 0120-giac-3.js |
| hasConstant | 7599 | 4 | — | 0120-giac-3.js |
| rowValue | 7604 | 9 | — | 0120-giac-3.js |
| insertText | 7616 | 1 | — | 0120-giac-3.js |
| wrapValue | 7617 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7620 | 7 | — | 0120-giac-3.js |
| roundHowText | 7628 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7634 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7640 | 1 | — | 0120-giac-3.js |
| sureZeros | 7645 | 5 | — | 0120-giac-3.js |
| farFrom | 7651 | 8 | — | 0120-giac-3.js |
| halfUlp | 7660 | 1 | — | 0120-giac-3.js |
| keptValue | 7668 | 8 | — | 0120-giac-3.js |
| applyUnc | 7678 | 1 | — | 0120-giac-3.js |
| settlePM | 7683 | 1 | — | 0120-giac-3.js |
| settleUnc | 7688 | 22 | — | 0120-giac-3.js |
| pmRight | 7727 | 1 | — | 0120-giac-3.js |
| lossKind | 7728 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7743 | 1 | — | 0120-giac-3.js |
| lossFound | 7747 | 18 | — | 0120-giac-3.js |
| settleLoss | 7767 | 35 | — | 0120-giac-3.js |
| lossPreview | 7804 | 6 | — | 0120-giac-3.js |
| decParts | 7812 | 1 | — | 0120-giac-3.js |
| sigDigits | 7814 | 1 | — | 0120-giac-3.js |
| roundSig | 7816 | 1 | — | 0120-giac-3.js |
| decAgree | 7818 | 1 | — | 0120-giac-3.js |
| curPrecision | 7820 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7824 | 1 | — | 0120-giac-3.js |
| ansBack | 7840 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7858 | 1 | — | 0120-giac-3.js |
| bigGet | 7864 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7867 | 1 | — | 0120-giac-3.js |
| bigTried | 7868 | 1 | — | 0120-giac-3.js |
| hpGet | 7869 | 1 | — | 0120-giac-3.js |
| selUnc | 7873 | 5 | — | 0120-giac-3.js |
| lineUsable | 7879 | 1 | — | 0120-giac-3.js |
| refApprox | 7881 | 6 | — | 0120-giac-3.js |
| refineRefs | 7891 | 36 | — | 0120-giac-3.js |
| askExact | 7933 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7941 | 10 | — | 0120-giac-3.js |
| knowSure | 7953 | 26 | — | 0120-giac-3.js |
| sureRefs | 7980 | 1 | — | 0120-giac-3.js |
| lineAgain | 7986 | 1 | — | 0120-giac-3.js |
| ungrouped | 7987 | 1 | — | 0120-giac-3.js |
| bigExact | 7988 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8029 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8041 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8047 | 4 | — | 0120-giac-3.js |
| insertResult | 8052 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8090 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8099 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8101 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8107 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8108 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8116 | 1 | — | 0120-giac-3.js |
| renderHistory | 8124 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8163 | 4 | — | 0120-giac-3.js |
| drawOlder | 8167 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8182 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8186 | 12 | — | 0120-giac-3.js |
| historyItem | 8199 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8262 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8288 | 16 | — | 0120-giac-3.js |
| oneItems | 8310 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8311 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8312 | 11 | — | 0120-giac-3.js |
| oneLines | 8323 | 14 | — | 0120-giac-3.js |
| edgeFade | 8339 | 6 | — | 0120-giac-3.js |
| fadeSel | 8349 | 1 | — | 0120-giac-3.js |
| fadesIn | 8350 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8363 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8372 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8402 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8453 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8454 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8462 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8497 | 1 | — | 0120-giac-3.js |
| historyMenu | 8498 | 93 | — | 0120-giac-3.js |
| functionOfX | 8594 | 8 | — | 0120-giac-3.js |
| outerParens | 8603 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8622 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8681 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8691 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8701 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8714 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8718 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8730 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8732 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8745 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8748 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8768 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8774 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8775 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8782 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8812 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8813 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8817 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8835 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8953 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9000 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9189 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9251 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9283 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9304 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10418 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10432 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10435 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10442 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10459 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10463 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10464 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10476 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10486 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10548 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10588 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10717 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10759 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10766 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10767 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10779 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10780 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10781 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10782 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10788 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10814 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10822 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10888 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10930 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10939 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10948 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10957 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10967 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10981 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10997 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11002 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11014 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11015 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11017 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11020 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11026 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11039 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11040 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11042 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11049 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11067 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11078 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11083 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11097 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11113 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11127 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11128 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11177 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11179 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11222 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11240 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11248 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11269 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11270 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11283 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11299 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11333 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11347 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11354 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11355 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11367 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11372 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11532 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11542 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11560 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11569 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11590 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11596 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11617 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11623 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11633 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11648 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11680 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11685 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11724 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11754 | 4 | — | 0150-a-line-of-the.js |
| layers | 11758 | 17 | — | 0150-a-line-of-the.js |
| panel | 11777 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11822 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11895 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11903 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11924 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11929 | 14 | — | 0160-examples.js |
| runStarter | 11943 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11953 | 1 | — | 0160-examples.js |
| useExample | 12095 | 5 | — | 0160-examples.js |
| openExamples | 12100 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12134 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12174 | 7 | — | 0170-catalogs.js |
| catName | 12218 | 1 | — | 0170-catalogs.js |
| openCatalog | 12337 | 73 | — | 0170-catalogs.js |
| localName | 12415 | 6 | — | 0170-catalogs.js |
| catalogRow | 12421 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12462 | 11 | — | 0170-catalogs.js |
| useItem | 12473 | 5 | — | 0170-catalogs.js |
| unitText | 12515 | 5 | — | 0170-catalogs.js |
| loadSugData | 12520 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12527 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12555 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12571 | 15 | — | 0170-catalogs.js |
| unitsIn | 12588 | 14 | — | 0170-catalogs.js |
| unitNote | 12602 | 1 | — | 0170-catalogs.js |
| conversionChips | 12637 | 13 | — | 0170-catalogs.js |
| nameChips | 12652 | 40 | — | 0170-catalogs.js |
| unitCategory | 12693 | 4 | — | 0170-catalogs.js |
| showSuggest | 12697 | 11 | — | 0170-catalogs.js |
| applySuggest | 12709 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12730 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12772 | 62 | — | 0170-catalogs.js |
| argContext | 12840 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12858 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12894 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12922 | 1 | — | 0180-plot.js |
| topParts | 12924 | 12 | — | 0180-plot.js |
| topEquals | 12937 | 9 | — | 0180-plot.js |
| polarText | 12947 | 1 | — | 0180-plot.js |
| lineItems | 12949 | 28 | — | 0180-plot.js |
| equal2dKey | 12981 | 1 | — | 0180-plot.js |
| equal2dFor | 12982 | 9 | — | 0180-plot.js |
| plotItems | 12991 | 7 | — | 0180-plot.js |
| itemDefines | 13001 | 1 | — | 0180-plot.js |
| boxKind | 13016 | 1 | — | 0180-plot.js |
| tRange | 13018 | 1 | — | 0180-plot.js |
| sampleCurve | 13020 | 27 | — | 0180-plot.js |
| marchCells | 13049 | 48 | — | 0180-plot.js |
| gridAxis | 13097 | 1 | — | 0180-plot.js |
| computeImplicit | 13099 | 50 | — | 0180-plot.js |
| implicitWindow | 13150 | 8 | — | 0180-plot.js |
| shownExpr | 13161 | 1 | — | 0180-plot.js |
| setItems | 13162 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13202 | 1 | — | 0190-sliders.js |
| sliderLetters | 13204 | 10 | — | 0190-sliders.js |
| withSliders | 13215 | 4 | — | 0190-sliders.js |
| sliderOf | 13222 | 9 | — | 0190-sliders.js |
| sliderSet | 13231 | 5 | — | 0190-sliders.js |
| sliderValues | 13236 | 5 | — | 0190-sliders.js |
| sliderShown | 13241 | 1 | — | 0190-sliders.js |
| sliderBox | 13244 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13372 | 22 | — | 0190-sliders.js |
| sliderGif | 13396 | 39 | — | 0190-sliders.js |
| frameWithBand | 13436 | 12 | — | 0190-sliders.js |
| closedCurve | 13450 | 6 | — | 0190-sliders.js |
| selfCrossings | 13462 | 35 | — | 0190-sliders.js |
| crossesItself | 13497 | 38 | — | 0190-sliders.js |
| overlapShare | 13538 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13574 | 1 | — | 0190-sliders.js |
| curveValue | 13575 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13591 | 23 | — | 0190-sliders.js |
| computeCurves | 13614 | 12 | — | 0190-sliders.js |
| curvesBox | 13627 | 8 | — | 0190-sliders.js |
| drawCurves | 13635 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13655 | 10 | — | 0190-sliders.js |
| openPlot | 13665 | 207 | — | 0190-sliders.js |
| openPlotWith | 13880 | 30 | — | 0190-sliders.js |
| askEngine | 13915 | 4 | — | 0190-sliders.js |
| askNumber | 13924 | 4 | — | 0190-sliders.js |
| askText | 13930 | 1 | — | 0190-sliders.js |
| withoutC | 13934 | 8 | — | 0190-sliders.js |
| applyPending | 13943 | 45 | — | 0190-sliders.js |
| compute | 13988 | 98 | — | 0190-sliders.js |
| autoView | 14086 | 50 | — | 0190-sliders.js |
| ctlRoom | 14137 | 4 | — | 0190-sliders.js |
| withoutRoom | 14142 | 5 | — | 0190-sliders.js |
| gifRoom | 14148 | 5 | — | 0190-sliders.js |
| niceStep | 14153 | 6 | — | 0190-sliders.js |
| fmt | 14160 | 7 | — | 0190-sliders.js |
| gridValues | 14169 | 8 | — | 0190-sliders.js |
| viewOk | 14178 | 4 | — | 0190-sliders.js |
| draw | 14182 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14293 | 27 | — | 0190-sliders.js |
| shortValue | 14322 | 10 | — | 0190-sliders.js |
| zoom | 14332 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14363 | 134 | — | 0190-sliders.js |
| showPoint | 14497 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14523 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14571 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14572 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14577 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14593 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14597 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14598 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14613 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14642 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14652 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14673 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14725 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14732 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14736 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14747 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14758 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14768 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14794 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14810 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14831 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14838 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14845 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14864 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14882 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14884 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14897 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14924 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14926 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14931 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14944 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14952 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14954 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14974 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14997 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15003 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15010 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15029 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15060 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15072 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15085 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15087 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15092 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15098 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15099 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15101 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15102 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15109 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15120 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15148 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15216 | 62 | — | 0230-area.js |
| syncAreaBox | 15279 | 8 | — | 0230-area.js |
| setAreaOpen | 15289 | 11 | — | 0230-area.js |
| revToggled | 15302 | 11 | — | 0230-area.js |
| revFailed | 15321 | 6 | — | 0230-area.js |
| revLit | 15327 | 1 | — | 0230-area.js |
| revTo3d | 15328 | 25 | — | 0230-area.js |
| revHint | 15355 | 13 | — | 0230-area.js |
| revReady | 15370 | 7 | — | 0230-area.js |
| buildShapes | 15381 | 27 | — | 0230-area.js |
| buildShapes2d | 15408 | 1 | — | 0230-area.js |
| drawShape2d | 15411 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15423 | 23 | — | 0230-area.js |
| areaG | 15446 | 1 | — | 0230-area.js |
| areaTyped | 15450 | 1 | — | 0230-area.js |
| areaPairChanged | 15451 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15523 | 16 | — | 0230-area.js |
| findCrossings | 15543 | 35 | — | 0230-area.js |
| crossingsOver | 15581 | 12 | — | 0230-area.js |
| niceNumber | 15595 | 14 | — | 0230-area.js |
| short | 15609 | 1 | — | 0230-area.js |
| splitRoots | 15611 | 8 | — | 0230-area.js |
| computeArea | 15622 | 11 | — | 0230-area.js |
| areaNotDrawn | 15634 | 10 | — | 0230-area.js |
| areaKey | 15645 | 4 | — | 0230-area.js |
| showAreaMode | 15649 | 7 | — | 0230-area.js |
| setAreaMode | 15656 | 11 | — | 0230-area.js |
| revealArea | 15668 | 9 | — | 0230-area.js |
| computeAreaOnly | 15678 | 75 | — | 0230-area.js |
| seriesY | 15755 | 11 | — | 0230-area.js |
| drawArea | 15766 | 88 | — | 0230-area.js |
| fmtK | 15855 | 5 | — | 0230-area.js |
| revState | 15861 | 4 | — | 0230-area.js |
| revUndoable | 15865 | 12 | — | 0230-area.js |
| revRestore | 15877 | 7 | — | 0230-area.js |
| revOpen | 15885 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15904 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15905 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15907 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15912 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15924 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15927 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15942 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15976 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15983 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15991 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16012 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16022 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16026 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16081 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16083 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16221 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16248 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16331 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16477 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16509 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16522 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16538 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16539 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16541 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16553 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16566 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16573 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16577 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16588 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16794 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16811 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16976 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16994 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16997 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17021 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17041 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17048 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17073 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17086 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17152 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17265 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17300 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17313 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17343 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17365 | 1 | — | 0260-volume.js |
| shapeTo3d | 17367 | 7 | — | 0260-volume.js |
| buildVolume3d | 17374 | 143 | — | 0260-volume.js |
| volumeAuto | 17519 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17531 | 6 | — | 0260-volume.js |
| drawSphere | 17539 | 26 | — | 0260-volume.js |
| clearVolume | 17566 | 8 | — | 0260-volume.js |
| setVolumeShade | 17576 | 15 | — | 0260-volume.js |
| solidNow | 17599 | 7 | — | 0260-volume.js |
| showSolidValues | 17606 | 17 | — | 0260-volume.js |
| solidRefresh | 17624 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17629 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17636 | 30 | — | 0260-volume.js |
| volumeSetup | 17667 | 10 | — | 0260-volume.js |
| realRegion | 17687 | 10 | — | 0260-volume.js |
| findRealRegion | 17697 | 58 | — | 0260-volume.js |
| signChanges | 17756 | 9 | — | 0260-volume.js |
| polar | 17765 | 1 | — | 0260-volume.js |
| regionExpr | 17768 | 6 | — | 0260-volume.js |
| regionNumeric | 17776 | 10 | — | 0260-volume.js |
| regionDigits | 17787 | 1 | — | 0260-volume.js |
| regionExact | 17793 | 1 | — | 0260-volume.js |
| regionIntegral | 17796 | 9 | — | 0260-volume.js |
| aboutValue | 17806 | 1 | — | 0260-volume.js |
| computeVolume | 17809 | 32 | — | 0260-volume.js |
| encOffer | 17844 | 9 | — | 0260-volume.js |
| computeSurface | 17855 | 64 | — | 0260-volume.js |
| encD | 17942 | 1 | — | 0260-volume.js |
| encGrid | 17944 | 5 | — | 0260-volume.js |
| encParts | 17950 | 22 | — | 0260-volume.js |
| encEdge | 17974 | 14 | — | 0260-volume.js |
| nearSimples | 17989 | 12 | — | 0260-volume.js |
| nearSimple | 18001 | 1 | — | 0260-volume.js |
| shiftSq | 18003 | 1 | — | 0260-volume.js |
| encValues | 18005 | 1 | — | 0260-volume.js |
| encRound | 18007 | 39 | — | 0260-volume.js |
| encRect | 18048 | 33 | — | 0260-volume.js |
| encSum | 18083 | 28 | — | 0260-volume.js |
| encNumeric | 18113 | 6 | — | 0260-volume.js |
| encText | 18120 | 12 | — | 0260-volume.js |
| encExpr | 18134 | 13 | — | 0260-volume.js |
| encIntegral | 18149 | 20 | — | 0260-volume.js |
| encRegion | 18172 | 34 | — | 0260-volume.js |
| computeEnclosed | 18207 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18297 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18298 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18311 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18323 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18344 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18346 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18446 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18519 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18536 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18536 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18538 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18545 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18560 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18568 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18574 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18608 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18618 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18630 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18714 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18720 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18729 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18801 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18803 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18812 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18837 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18868 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18934 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18954 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18967 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18978 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18979 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18985 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19035 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19036 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19042 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19066 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19075 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19106 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19113 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19116 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19123 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19141 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19145 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19169 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19176 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19181 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19182 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19366 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19379 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19429 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19437 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19453 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19487 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19505 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19506 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19513 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19519 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19531 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19536 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19551 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19570 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19591 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19641 | 10 | — | 0290-3d-plot-1.js |
| labText | 19652 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19655 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19656 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19667 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19682 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19687 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19706 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19721 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19750 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19752 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19754 | 1 | — | 0290-3d-plot-1.js |
| digits | 19756 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19766 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19770 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19777 | 29 | — | 0290-3d-plot-1.js |
| digText | 19807 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19816 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19818 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19820 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19824 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19836 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19916 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19925 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19941 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19948 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20121 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20148 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20177 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20198 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20210 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20223 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20236 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20294 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20297 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20326 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20404 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20435 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20476 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20521 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20528 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20534 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20543 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20548 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20554 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20555 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20556 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20560 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20561 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20562 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20570 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20622 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20646 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20703 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20733 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20764 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20788 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20795 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20850 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20857 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21068 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21087 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21130 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21133 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21134 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21136 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21140 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21146 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21261 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21310 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21330 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21465 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21478 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21535 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21656 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21821 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21864 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22064 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22085 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22087 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22098 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22117 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22148 | 1 | — | 0310-3d-plot-3.js |
| pp | 22150 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22153 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22160 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22170 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22177 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22215 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22255 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22263 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22270 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22300 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22302 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22309 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22326 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22340 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22415 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22530 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22600 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22629 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22682 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22707 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22766 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22778 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23030 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23034 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23817 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23830 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23851 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23882 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24102 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24103 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24105 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24114 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24115 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24117 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24120 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24121 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24127 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24138 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24139 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24152 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24185 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24199 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24219 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24242 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24266 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24287 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24302 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24322 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24348 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24358 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24382 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24395 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24421 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24958 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24964 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24966 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24985 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25043 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25047 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25053 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25061 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25073 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25279 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25282 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25285 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25286 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25287 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25313 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25320 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25332 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25341 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25361 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25384 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25390 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25394 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25413 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25451 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25495 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25529 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25531 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25532 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25538 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25540 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25552 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25565 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25577 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25588 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25607 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25620 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25642 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25649 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25661 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25666 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25711 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25739 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25754 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25791 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25859 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26079 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26104 | 14 | — | 0380-user-definitions.js |
| noteNames | 26119 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26138 | 8 | — | 0380-user-definitions.js |
| noArgument | 26147 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26148 | 27 | — | 0380-user-definitions.js |
| renameDef | 26179 | 9 | — | 0380-user-definitions.js |
| defsNow | 26189 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26195 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26211 | 1 | — | 0380-user-definitions.js |
| openDefs | 26212 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26358 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26366 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26385 | 9 | — | 0390-exchange-rates.js |
| openRates | 26394 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26428 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26438 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26439 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26448 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26459 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26469 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26513 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26534 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26546 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26559 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26572 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26573 | 28 | — | 0400-history-search-selection.js |
| selKey | 26606 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26607 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26631 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26656 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26664 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26693 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26701 | 12 | — | 0400-history-search-selection.js |
| selMore | 26713 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26786 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26791 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26803 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26804 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26820 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26829 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26854 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26879 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26893 | 7 | — | 0410-memory-keys.js |
| showMemory | 26900 | 10 | — | 0410-memory-keys.js |
| memOp | 26916 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26933 | 3 | — | 0410-memory-keys.js |
| memAdd | 26936 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26995 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27000 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27017 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27027 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27033 | 5 | — | 0420-what-is-new.js |
| closeNews | 27040 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27041 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27092 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27115 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27116 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27119 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27130 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27132 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27161 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27171 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27176 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27185 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27235 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27237 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27253 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27262 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27271 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27289 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27311 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27329 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27338 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27355 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27358 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27364 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27373 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27383 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27394 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27418 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27439 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27440 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27454 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27460 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27466 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27481 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27585 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27592 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27620 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27626 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27635 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27642 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27649 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27651 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27657 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27662 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27667 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27668 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27669 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27678 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27683 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27694 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27701 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27725 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27728 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27745 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27776 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27783 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27786 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27789 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27793 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27804 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27823 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28042 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28060 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28062 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28070 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28073 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28082 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28089 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28096 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28124 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28125 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28129 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28141 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28155 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28217 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28250 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28338 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28351 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28384 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28448 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28450 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28488 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28495 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28497 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28498 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28500 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28500 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28502 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28504 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28507 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28511 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28511 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28513 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28514 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28515 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28517 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28519 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28532 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28536 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28537 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28541 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28600 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28610 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28620 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28718 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28792 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28841 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28915 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28955 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28961 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29019 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29026 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29028 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29048 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29049 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29050 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29052 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29055 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29056 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29102 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29117 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29121 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29127 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29133 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29179 | 1 | — | 0450-conversion.js |
| fuelFrom | 29180 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29183 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29202 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29204 | 5 | — | 0460-statistics-1.js |
| statNum | 29210 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29225 | 5 | — | 0460-statistics-1.js |
| statVal | 29234 | 4 | — | 0460-statistics-1.js |
| statPlain | 29246 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29257 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29269 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29281 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29294 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29301 | 4 | — | 0460-statistics-1.js |
| statMedian | 29311 | 1 | — | 0460-statistics-1.js |
| statSum | 29315 | 5 | — | 0460-statistics-1.js |
| statOne | 29321 | 17 | — | 0460-statistics-1.js |
| allSame | 29341 | 1 | — | 0460-statistics-1.js |
| statLine | 29344 | 17 | — | 0460-statistics-1.js |
| statR2 | 29363 | 10 | — | 0460-statistics-1.js |
| statModels | 29374 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29491 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29504 | 21 | — | 0460-statistics-1.js |
| slipKey | 29553 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29555 | 155 | — | 0460-statistics-1.js |
| importDecode | 29725 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29742 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29763 | 7 | — | 0460-statistics-1.js |
| importParse | 29771 | 33 | — | 0460-statistics-1.js |
| importFailText | 29804 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29815 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29830 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29905 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29929 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29935 | 2 | — | 0460-statistics-1.js |
| noteWord | 29939 | 1 | — | 0460-statistics-1.js |
| noteUses | 29941 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29955 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30629 | 9 | — | 0460-statistics-1.js |
| DISTS | 30639 | 7 | — | 0460-statistics-1.js |
| distCheck | 30648 | 7 | — | 0460-statistics-1.js |
| distPdf | 30656 | 14 | — | 0460-statistics-1.js |
| distMoments | 30691 | 7 | — | 0470-statistics-2.js |
| distRange | 30698 | 8 | — | 0470-statistics-2.js |
| distExpr | 30712 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30729 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30772 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30800 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30816 | 8 | — | 0470-statistics-2.js |
| tickNum | 30824 | 1 | — | 0470-statistics-2.js |
| binStep | 30828 | 10 | — | 0470-statistics-2.js |
| statPoly | 30839 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30860 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30862 | 1 | — | 0470-statistics-2.js |
| statsNow | 30868 | 1 | — | 0470-statistics-2.js |
| statsWith | 30875 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30887 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30910 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30924 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31662 | 5 | — | 0470-statistics-2.js |
| convertPane | 31669 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31676 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32088 | 1 | — | 0480-tools-1.js |
| toolMatches | 32089 | 6 | — | 0480-tools-1.js |
| toolTexts | 32100 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32113 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32122 | 4 | — | 0480-tools-1.js |
| toolMoment | 32131 | 1 | — | 0480-tools-1.js |
| toolCopy | 32132 | 1 | — | 0480-tools-1.js |
| toolKeep | 32133 | 1 | — | 0480-tools-1.js |
| toolMemo | 32135 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32136 | 1 | — | 0480-tools-1.js |
| itApi | 32137 | 8 | — | 0480-tools-1.js |
| loadCAD | 32146 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32152 | 4 | — | 0480-tools-1.js |
| cadApi | 32156 | 12 | — | 0480-tools-1.js |
| openCAD | 32168 | 4 | — | 0480-tools-1.js |
| pickCad | 32174 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32199 | 8 | — | 0480-tools-1.js |
| cadArrived | 32207 | 26 | — | 0480-tools-1.js |
| loadAR | 32234 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32237 | 4 | — | 0480-tools-1.js |
| arApi | 32243 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32250 | 3 | — | 0480-tools-1.js |
| loadTech | 32256 | 4 | — | 0480-tools-1.js |
| jsonOf | 32260 | 1 | — | 0480-tools-1.js |
| techApi | 32261 | 23 | — | 0480-tools-1.js |
| openTech | 32284 | 3 | — | 0480-tools-1.js |
| addToolLine | 32289 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32303 | 1 | — | 0480-tools-1.js |
| itKindOf | 32308 | 15 | — | 0480-tools-1.js |
| itWork | 32323 | 4 | — | 0480-tools-1.js |
| itPreview | 32328 | 8 | — | 0480-tools-1.js |
| itCommit | 32337 | 8 | — | 0480-tools-1.js |
| updateItBand | 32348 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32364 | 3 | — | 0480-tools-1.js |
| useTool | 32367 | 11 | — | 0480-tools-1.js |
| toolRow | 32378 | 5 | — | 0480-tools-1.js |
| openTools | 32383 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32449 | 2 | — | 0480-tools-1.js |
| PV | 32452 | 23 | — | 0480-tools-1.js |
| PHYS | 32477 | 144 | — | 0480-tools-1.js |
| sigDigits | 32622 | 8 | — | 0480-tools-1.js |
| sigRound | 32632 | 13 | — | 0480-tools-1.js |
| unitShow | 32646 | 1 | — | 0480-tools-1.js |
| supNum | 32647 | 1 | — | 0480-tools-1.js |
| unitDim | 32650 | 8 | — | 0480-tools-1.js |
| ownPut | 32660 | 7 | — | 0480-tools-1.js |
| closedExpr | 32670 | 1 | — | 0480-tools-1.js |
| physValue | 32671 | 15 | — | 0480-tools-1.js |
| physParse | 32687 | 6 | — | 0480-tools-1.js |
| physSolve | 32694 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32735 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32932 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32933 | 1 | — | 0480-tools-1.js |
| prRng | 32936 | 5 | — | 0480-tools-1.js |
| prGcd | 32941 | 1 | — | 0480-tools-1.js |
| prQ | 32942 | 1 | — | 0480-tools-1.js |
| prQtext | 32943 | 1 | — | 0480-tools-1.js |
| prPoly | 32946 | 9 | — | 0480-tools-1.js |
| prMake | 32956 | 75 | — | 0480-tools-1.js |
| prSteps | 33032 | 1 | — | 0480-tools-1.js |
| prAsk | 33033 | 6 | — | 0480-tools-1.js |
| prAnswer | 33040 | 8 | — | 0480-tools-1.js |
| prParts | 33049 | 7 | — | 0480-tools-1.js |
| prJudge | 33057 | 23 | — | 0480-tools-1.js |
| prHint | 33081 | 11 | — | 0480-tools-1.js |
| prRedo | 33092 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33093 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33094 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33098 | 2 | — | 0480-tools-1.js |
| prIsIT | 33100 | 1 | — | 0480-tools-1.js |
| prSub | 33101 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33102 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33103 | 76 | — | 0480-tools-1.js |
| prAskIT | 33179 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33205 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33217 | 18 | — | 0480-tools-1.js |
| prHintIT | 33236 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33264 | 32 | — | 0480-tools-1.js |
| itGoName | 33412 | 6 | — | 0490-tools-2.js |
| itGo | 33418 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33423 | 23 | — | 0490-tools-2.js |
| openITIndex | 33446 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33460 | 13 | — | 0490-tools-2.js |
| prPrint | 33473 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33483 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33593 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33677 | 1 | — | 0490-tools-2.js |
| cardOf | 33686 | 1 | — | 0490-tools-2.js |
| levelName | 33687 | 1 | — | 0490-tools-2.js |
| openLearn | 33688 | 30 | — | 0490-tools-2.js |
| cardGraph | 33719 | 34 | — | 0490-tools-2.js |
| cardExample | 33757 | 18 | — | 0490-tools-2.js |
| cardSection | 33775 | 1 | — | 0490-tools-2.js |
| symLearned | 33792 | 1 | — | 0490-tools-2.js |
| symDictInto | 33793 | 26 | — | 0490-tools-2.js |
| symExample | 33823 | 7 | — | 0490-tools-2.js |
| symSlider | 33831 | 25 | — | 0490-tools-2.js |
| openSymCard | 33857 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33884 | 33 | — | 0490-tools-2.js |
| openCard | 33918 | 34 | — | 0490-tools-2.js |
| autoArgs | 33953 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33963 | 27 | — | 0490-tools-2.js |
| keyWhere | 33994 | 8 | — | 0490-tools-2.js |
| howShown | 34002 | 1 | — | 0490-tools-2.js |
| howGo | 34003 | 1 | — | 0490-tools-2.js |
| howRow | 34004 | 9 | — | 0490-tools-2.js |
| cardForLine | 34014 | 24 | — | 0490-tools-2.js |
| cardKeys | 34039 | 1 | — | 0490-tools-2.js |
| cardHow | 34044 | 7 | — | 0490-tools-2.js |
| lsE | 34052 | 1 | — | 0490-tools-2.js |
| lsS | 34053 | 1 | — | 0490-tools-2.js |
| ownText | 34055 | 1 | — | 0490-tools-2.js |
| lessonFill | 34066 | 10 | — | 0490-tools-2.js |
| prHow | 34078 | 1 | — | 0490-tools-2.js |
| unitSheet | 34081 | 10 | — | 0490-tools-2.js |
| newestLine | 34094 | 1 | — | 0490-tools-2.js |
| openToolId | 34095 | 1 | — | 0490-tools-2.js |
| open3dTry | 34096 | 7 | — | 0490-tools-2.js |
| needLine | 34103 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34104 | 36 | — | 0490-tools-2.js |
| openAppCard | 34140 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34159 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34164 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34172 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34184 | 8 | — | 0500-lists.js |
| openLists | 34192 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34202 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34269 | 2 | — | 0510-result-actions.js |
| copyActs | 34271 | 1 | — | 0510-result-actions.js |
| valueSheet | 34272 | 6 | — | 0510-result-actions.js |
| resultSheet | 34286 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34299 | 7 | — | 0510-result-actions.js |
| keepResult | 34313 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34487 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34695 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34735 | 1 | — | 0520-settings.js |
| updateChips | 34736 | 14 | — | 0520-settings.js |
| fitBar | 34756 | 8 | — | 0520-settings.js |
| fitEntry | 34778 | 12 | — | 0520-settings.js |
| fieldInSight | 34791 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34801 | 10 | — | 0520-settings.js |
| precisionSheet | 34812 | 14 | — | 0520-settings.js |
| cycle | 34826 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34852 | 5 | — | 0530-about.js |
| shareApp | 34858 | 6 | — | 0530-about.js |
| sendFeedback | 34866 | 9 | — | 0530-about.js |
| openAbout | 34875 | 51 | — | 0530-about.js |
| loadLicenses | 34927 | 10 | — | 0530-about.js |
| openLicenses | 34937 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34967 | 1 | — | 0540-pro.js |
| proPrompt | 34973 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35010 | 5 | — | 0540-pro.js |
| openTerms | 35018 | 1 | — | 0540-pro.js |
| cautionLine | 35024 | 4 | — | 0540-pro.js |
| joinSentences | 35029 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35034 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35046 | 1 | — | 0540-pro.js |
| PRO_LINE | 35048 | 24 | — | 0540-pro.js |
| PRO_INFO | 35073 | 32 | — | 0540-pro.js |
| proFeatures | 35109 | 7 | — | 0540-pro.js |
| proIco | 35139 | 6 | — | 0540-pro.js |
| freeFeatures | 35146 | 6 | — | 0540-pro.js |
| openPro | 35152 | 7 | — | 0540-pro.js |
| proStrip | 35163 | 18 | — | 0540-pro.js |
| fillPro | 35181 | 78 | — | 0540-pro.js |
| buyPro | 35259 | 4 | — | 0540-pro.js |
| restorePro | 35263 | 5 | — | 0540-pro.js |
| proChanged | 35269 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35285 | 30 | — | 0550-export.js |
| plainNumber | 35320 | 4 | — | 0550-export.js |
| clearHistImport | 35332 | 4 | histImport | 0550-export.js |
| importHistory | 35336 | 6 | histImport | 0550-export.js |
| csvContext | 35357 | 6 | — | 0550-export.js |
| readContext | 35363 | 13 | — | 0550-export.js |
| mapSnapshot | 35376 | 1 | — | 0550-export.js |
| fitFormOk | 35381 | 1 | — | 0550-export.js |
| histArith | 35382 | 1 | — | 0550-export.js |
| histValueOk | 35383 | 1 | — | 0550-export.js |
| saysExact | 35386 | 1 | — | 0550-export.js |
| keptValueOk | 35387 | 1 | — | 0550-export.js |
| histDec | 35395 | 1 | — | 0550-export.js |
| histKindCell | 35403 | 1 | — | 0550-export.js |
| histValueCell | 35410 | 1 | — | 0550-export.js |
| histSolFits | 35413 | 9 | — | 0550-export.js |
| histValueFits | 35425 | 21 | — | 0550-export.js |
| histToolFromFile | 35450 | 15 | — | 0550-export.js |
| exprForm | 35469 | 1 | — | 0550-export.js |
| histKeyExpr | 35470 | 1 | — | 0550-export.js |
| histFromComma | 35472 | 7 | — | 0550-export.js |
| histFromFile | 35483 | 6 | — | 0550-export.js |
| histExprFromFile | 35492 | 4 | — | 0550-export.js |
| histMinute | 35498 | 1 | — | 0550-export.js |
| histFileSame | 35511 | 23 | — | 0550-export.js |
| histAnswerKey | 35537 | 6 | — | 0550-export.js |
| histSameLine | 35546 | 2 | — | 0550-export.js |
| renumberRead | 35552 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35567 | 6 | — | 0550-export.js |
| parseHistoryFile | 35574 | 92 | — | 0550-export.js |
| histCsvKey | 35691 | 1 | — | 0550-export.js |
| readHistoryFile | 35700 | 85 | histPinned | 0550-export.js |
| historyFileText | 35789 | 1 | — | 0550-export.js |
| exportHistory | 35792 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35823 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35828 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35836 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35846 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35852 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35861 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35879 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35909 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35932 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35939 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35974 | 7 | — | 0570-back-pause.js |
| resetKeys | 35985 | 5 | — | 0570-back-pause.js |
| resetSheet | 35990 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36015 | 12 | — | 0570-back-pause.js |
| undoReady | 36029 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36033 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36035 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36038 | 7 | — | 0570-back-pause.js |
| resetAll | 36045 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36075 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36084 | 23 | — | 0570-back-pause.js |
| defsOf | 36107 | 1 | — | 0570-back-pause.js |
| namesGone | 36109 | 10 | — | 0570-back-pause.js |
| putBackLater | 36122 | 7 | — | 0570-back-pause.js |
| lostSheet | 36131 | 10 | — | 0570-back-pause.js |
| resetUndo | 36141 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36202 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36211 | 4 | — | 0570-back-pause.js |
| plainObj | 36215 | 1 | — | 0570-back-pause.js |
| keptInner | 36217 | 1 | — | 0570-back-pause.js |
| nameOk | 36219 | 1 | — | 0570-back-pause.js |
| textOk | 36220 | 1 | — | 0570-back-pause.js |
| defVarOk | 36221 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36222 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36225 | 2 | — | 0570-back-pause.js |
| backupValue | 36228 | 57 | — | 0570-back-pause.js |
| backupCheck | 36288 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36337 | 4 | — | 0570-back-pause.js |
| utf8Size | 36362 | 10 | — | 0570-back-pause.js |
| megabytes | 36372 | 1 | — | 0570-back-pause.js |
| groupedInt | 36373 | 1 | — | 0570-back-pause.js |
| backupOver | 36375 | 35 | — | 0570-back-pause.js |
| backupData | 36411 | 24 | — | 0570-back-pause.js |
| backupExport | 36435 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36472 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36486 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36504 | 13 | — | 0570-back-pause.js |
| backupArrived | 36518 | 7 | — | 0570-back-pause.js |
| backupSheet | 36526 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36556 | 1 | — | 0570-back-pause.js |
| defineEach | 36558 | 13 | — | 0570-back-pause.js |
| backupApply | 36571 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36622 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36623 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36656 | 3 | — | 0580-boot.js |
| activeSkin | 36659 | 1 | — | 0580-boot.js |
| skinFace | 36661 | 6 | — | 0580-boot.js |
| openSettingAt | 36668 | 8 | — | 0580-boot.js |
| openThemes | 36677 | 5 | — | 0580-boot.js |
| closeSkinTip | 36687 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36688 | 21 | skinTip | 0580-boot.js |
| tellBars | 36712 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36722 | 7 | — | 0580-boot.js |
| addKeyHint | 36730 | 4 | — | 0580-boot.js |
| syncKeyHints | 36734 | 6 | — | 0580-boot.js |
| fitKeyHints | 36742 | 13 | — | 0580-boot.js |
| applyTheme | 36756 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36787 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36811 | 20 | — | 0580-boot.js |
| chooseLanguage | 36834 | 5 | — | 0580-boot.js |
| langAutoLabel | 36840 | 5 | — | 0580-boot.js |
| langAutoNote | 36845 | 1 | — | 0580-boot.js |
| setLanguage | 36846 | 25 | — | 0580-boot.js |
| boot | 36895 | 29 | — | 0580-boot.js |
| startupMark | 36929 | 8 | — | 0580-boot.js |
| startEngine | 36937 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
