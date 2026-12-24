# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 37,195、ページの関数の一番上の関数 1,665、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23190 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 31094 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 30125 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24581 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5193 | 266 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22934 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 26019 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27993 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34661 | 208 | settings | 0520-settings.js |
| buildConverter | 31850 | 207 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13739 | 204 | sliders (1.15.0) | 0190-sliders.js |
| curveSolidShape | 16659 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25233 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 22019 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9062 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 32905 | 187 | tools | 0480-tools-1.js |
| build3d | 19330 | 184 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 21012 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 20097 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16882 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21811 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11443 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29725 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26372 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32656 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16402 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17445 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4666 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16154 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14434 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11611 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1796 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2794 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28227 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1640 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10801 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1803 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2296 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2532 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26544 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8180 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2759 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26672 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29998 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1800 | 51 | 2 | keepLine, releaseKept |
| histSel | 1778 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1805 | 7 | 2 | liveCell, liveCellOff |
| page | 2087 | 7 | 2 | setPage, settingsChanged |
| sugData | 12562 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1780 | 5 | 2 | memAdd, memOp |
| backupTip | 36823 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1778 | 4 | 2 | closeNews, showNews |
| fromBand | 1806 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5157 | 4 | 2 | commit, commitWork |
| ansLater | 560 | 3 | 2 | ansAgain, ansBack |
| committing | 5157 | 3 | 2 | commit, commitWork |
| skinTip | 36888 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1778 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1805 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1876 | 2 | 2 | autoFold, foldKeys |
| refitT | 809 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 890 | 1 | 2 | openSettings, saveSettings |
| livePending | 1804 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5157 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11996 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12562 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35528 | 1 | 2 | clearHistImport, importHistory |
| S | 858 | 81 | 1 | openSettings |
| NF | 929 | 44 | 1 | applyNumFmt |
| commaMode | 929 | 34 | 1 | applyNumFmt |
| engineReady | 3440 | 11 | 1 | startEngine |
| ansNos | 1658 | 10 | 1 | setAnsNos |
| PRO | 1204 | 6 | 1 | proChanged |
| keysFolded | 2340 | 6 | 1 | foldKeys |
| dualKeys | 2296 | 5 | 1 | applyDualKeys |
| histTouching | 1819 | 4 | 1 | histTouchEnd |
| rpnKeys | 2251 | 4 | 1 | buildKeypad |
| digitsSeen | 27431 | 4 | 1 | digitsMark |
| histReveal | 1809 | 3 | 1 | revealHistLine |
| pinch | 1936 | 3 | 1 | bindPinch |
| engineName | 35041 | 3 | 1 | startEngine |
| ansFromPage | 570 | 2 | 1 | setAnsFromPage |
| liveRes | 1804 | 2 | 1 | showPreview |
| progEl | 2468 | 2 | 1 | progBand |
| rpnEl | 2667 | 2 | 1 | rpnPaint |
| previewTimer | 3440 | 2 | 1 | exprChanged |
| busyTimer | 5157 | 2 | 1 | commitWork |
| flashTimer | 5480 | 2 | 1 | flashRecorded |
| heldTimer | 378 | 1 | 1 | heldNote |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 32 | — | 0020-helpers.js |
| manualGo | 476 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 576 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 787 | 1 | — | 0040-settings.js |
| clampText | 788 | 1 | — | 0040-settings.js |
| textFactor | 789 | 1 | — | 0040-settings.js |
| textScale | 790 | 1 | — | 0040-settings.js |
| histScale | 791 | 1 | — | 0040-settings.js |
| wrapMode | 799 | 1 | — | 0040-settings.js |
| wrapChars | 800 | 1 | — | 0040-settings.js |
| applyWrap | 801 | 5 | — | 0040-settings.js |
| applyTextSize | 810 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 826 | 5 | refitT | 0040-settings.js |
| setTextFactor | 833 | 8 | — | 0040-settings.js |
| saveSettings | 891 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 911 | 4 | — | 0050-number-format.js |
| localeFormat | 918 | 11 | — | 0050-number-format.js |
| groupLike | 936 | 14 | — | 0050-number-format.js |
| applyNumFmt | 951 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 983 | 14 | — | 0050-number-format.js |
| isDigit | 997 | 1 | — | 0050-number-format.js |
| ungroupDots | 1003 | 5 | — | 0050-number-format.js |
| unApart | 1011 | 1 | — | 0050-number-format.js |
| toInternal | 1012 | 12 | — | 0050-number-format.js |
| basedPoint | 1025 | 1 | — | 0050-number-format.js |
| toDisplay | 1030 | 1 | — | 0050-number-format.js |
| answerDisplay | 1032 | 1 | — | 0050-number-format.js |
| withSigns | 1033 | 7 | — | 0050-number-format.js |
| displayed | 1040 | 8 | — | 0050-number-format.js |
| mathSource | 1065 | 13 | — | 0050-number-format.js |
| commaMath | 1079 | 17 | — | 0050-number-format.js |
| decSign | 1097 | 1 | — | 0050-number-format.js |
| digitSpaces | 1109 | 25 | — | 0050-number-format.js |
| groupedRun | 1137 | 11 | — | 0050-number-format.js |
| barsProblem | 1151 | 5 | — | 0050-number-format.js |
| formatProblem | 1157 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1205 | 8 | — | 0060-pro.js |
| proOffered | 1213 | 1 | — | 0060-pro.js |
| hasPro | 1214 | 1 | — | 0060-pro.js |
| proGate | 1285 | 6 | — | 0060-pro.js |
| maxPrecision | 1291 | 1 | — | 0060-pro.js |
| try3dLeft | 1301 | 4 | — | 0060-pro.js |
| can3d | 1305 | 1 | — | 0060-pro.js |
| may3d | 1307 | 1 | — | 0060-pro.js |
| open3dOk | 1309 | 6 | — | 0060-pro.js |
| startTry3d | 1315 | 6 | — | 0060-pro.js |
| endTry3d | 1322 | 7 | — | 0060-pro.js |
| showTry3d | 1329 | 1 | — | 0060-pro.js |
| trycadLeft | 1334 | 1 | — | 0060-pro.js |
| trycadMark | 1338 | 1 | — | 0060-pro.js |
| trycadWasOn | 1339 | 1 | — | 0060-pro.js |
| cadOk | 1340 | 12 | — | 0060-pro.js |
| endTrycad | 1352 | 6 | — | 0060-pro.js |
| left3d | 1360 | 6 | — | 0060-pro.js |
| reviewApi | 1390 | 4 | — | 0060-pro.js |
| reviewRec | 1394 | 1 | — | 0060-pro.js |
| installTime | 1402 | 6 | — | 0060-pro.js |
| reviewWhy | 1409 | 22 | — | 0060-pro.js |
| reviewMoment | 1432 | 6 | — | 0060-pro.js |
| askReview | 1438 | 6 | — | 0060-pro.js |
| reviewNote | 1444 | 1 | — | 0060-pro.js |
| noteUse | 1450 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1455 | 9 | — | 0060-pro.js |
| reviewDone | 1465 | 7 | — | 0060-pro.js |
| decimalsOnly | 1479 | 1 | — | 0060-pro.js |
| optsFor | 1480 | 4 | — | 0060-pro.js |
| addNotes | 1487 | 4 | — | 0060-pro.js |
| exactBeside | 1494 | 4 | — | 0060-pro.js |
| plainerForms | 1498 | 17 | — | 0060-pro.js |
| engineOpts | 1515 | 7 | — | 0060-pro.js |
| timeLimit | 1545 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1563 | 14 | — | 0070-history.js |
| histLineCheck | 1605 | 16 | — | 0070-history.js |
| validAnsNo | 1621 | 1 | — | 0070-history.js |
| histNoOf | 1639 | 1 | — | 0070-history.js |
| numberLines | 1642 | 6 | histNo | 0070-history.js |
| ansSkip | 1657 | 1 | — | 0070-history.js |
| setAnsNos | 1666 | 4 | ansNos | 0070-history.js |
| ansOf | 1672 | 13 | — | 0070-history.js |
| ansFollowHistory | 1687 | 9 | — | 0070-history.js |
| ansOfNow | 1697 | 7 | — | 0070-history.js |
| keepAsAns | 1706 | 15 | — | 0070-history.js |
| ansNowIndex | 1722 | 6 | — | 0070-history.js |
| ansNowAt | 1729 | 6 | — | 0070-history.js |
| toAsk | 1750 | 1 | — | 0070-history.js |
| askUses | 1751 | 16 | — | 0070-history.js |
| saveHistoryNow | 1768 | 1 | — | 0070-history.js |
| trimHistory | 1771 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1830 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1836 | 1 | — | 0080-elements-1.js |
| histUser | 1837 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1838 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1864 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1879 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1890 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1912 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1918 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1937 | 1 | — | 0080-elements-1.js |
| pinchApply | 1940 | 9 | — | 0080-elements-1.js |
| freezeLong | 1953 | 9 | — | 0080-elements-1.js |
| thawLong | 1962 | 1 | — | 0080-elements-1.js |
| bindPinch | 1963 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2073 | 1 | — | 0080-elements-1.js |
| makeKey | 2112 | 45 | — | 0080-elements-1.js |
| bindPress | 2160 | 26 | — | 0080-elements-1.js |
| openVarPop | 2189 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2201 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2207 | 1 | — | 0080-elements-1.js |
| symPage | 2211 | 23 | — | 0080-elements-1.js |
| symFields | 2235 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2252 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2298 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2321 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2322 | 12 | — | 0080-elements-1.js |
| foldKeys | 2341 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2357 | 35 | — | 0080-elements-1.js |
| setPage | 2392 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2405 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2418 | 9 | — | 0080-elements-1.js |
| progOn | 2438 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2439 | 4 | — | 0080-elements-1.js |
| progType | 2444 | 7 | — | 0080-elements-1.js |
| progInt | 2452 | 5 | — | 0080-elements-1.js |
| progParts | 2457 | 11 | — | 0080-elements-1.js |
| progBand | 2469 | 10 | progEl | 0080-elements-1.js |
| progSave | 2479 | 1 | — | 0080-elements-1.js |
| rpnClean | 2495 | 10 | — | 0080-elements-1.js |
| rpnItem | 2506 | 8 | — | 0080-elements-1.js |
| rpnLine | 2515 | 1 | — | 0080-elements-1.js |
| rpnFill | 2517 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2524 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2531 | 1 | — | 0080-elements-1.js |
| rpnSave | 2533 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2534 | 1 | — | 0080-elements-1.js |
| rpnKey | 2538 | 7 | — | 0080-elements-1.js |
| rpnArg | 2548 | 14 | — | 0080-elements-1.js |
| rpnWork | 2565 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2575 | 1 | — | 0080-elements-1.js |
| rpnTake | 2576 | 15 | — | 0080-elements-1.js |
| rpnOp | 2591 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2616 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2627 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2638 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2644 | 7 | — | 0080-elements-1.js |
| rpnShown | 2655 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2668 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2697 | 3 | — | 0080-elements-1.js |
| openProgKeys | 2702 | 6 | — | 0080-elements-1.js |
| progRefresh | 2709 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2714 | 37 | — | 0080-elements-1.js |
| offerUndo | 2760 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2765 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2783 | 8 | — | 0080-elements-1.js |
| tgt | 2795 | 1 | — | 0080-elements-1.js |
| targetChanged | 2796 | 1 | — | 0080-elements-1.js |
| boxSelected | 2798 | 1 | — | 0080-elements-1.js |
| insert | 2799 | 32 | — | 0080-elements-1.js |
| naturalKey | 2836 | 17 | — | 0080-elements-1.js |
| naturalMove | 2855 | 11 | — | 0080-elements-1.js |
| mlOn | 2873 | 1 | — | 0080-elements-1.js |
| mlSetup | 2884 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2913 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2915 | 1 | — | 0080-elements-1.js |
| mlFromField | 2918 | 12 | — | 0080-elements-1.js |
| mlChanged | 2931 | 12 | — | 0080-elements-1.js |
| mlWords | 2944 | 5 | — | 0080-elements-1.js |
| mlTeX | 2954 | 15 | — | 0080-elements-1.js |
| mlInsert | 2970 | 11 | — | 0080-elements-1.js |
| mlAction | 2982 | 9 | — | 0080-elements-1.js |
| action | 2991 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3081 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3199 | 14 | — | 0080-elements-1.js |
| autosize | 3213 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3235 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3242 | 15 | — | 0080-elements-1.js |
| revealX | 3257 | 15 | — | 0080-elements-1.js |
| focusExpr | 3272 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3290 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3332 | 1 | — | 0086-key-modes.js |
| kmParen | 3334 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3340 | 5 | — | 0086-key-modes.js |
| kmBuild | 3345 | 12 | — | 0086-key-modes.js |
| kmTitle | 3357 | 1 | — | 0086-key-modes.js |
| kmChoose | 3358 | 5 | — | 0086-key-modes.js |
| kmSet | 3363 | 4 | — | 0086-key-modes.js |
| kmSync | 3368 | 22 | — | 0086-key-modes.js |
| kmLeave | 3391 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3395 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3413 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3424 | 6 | — | 0090-elements-2.js |
| normalizeField | 3430 | 7 | — | 0090-elements-2.js |
| noteField | 3447 | 9 | — | 0090-elements-2.js |
| stepField | 3456 | 13 | — | 0090-elements-2.js |
| syncTyping | 3471 | 1 | — | 0090-elements-2.js |
| exprChanged | 3472 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3493 | 1 | — | 0090-elements-2.js |
| asRead | 3494 | 1 | — | 0090-elements-2.js |
| treeProblem | 3496 | 17 | — | 0090-elements-2.js |
| isOpen | 3514 | 1 | — | 0090-elements-2.js |
| updateMathView | 3518 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3548 | 8 | — | 0090-elements-2.js |
| mathMarks | 3559 | 9 | — | 0090-elements-2.js |
| naturalSource | 3572 | 8 | — | 0090-elements-2.js |
| revealAt | 3580 | 10 | — | 0090-elements-2.js |
| revealIn | 3591 | 5 | — | 0090-elements-2.js |
| inputNotes | 3628 | 75 | — | 0090-elements-2.js |
| withNotes | 3705 | 10 | — | 0090-elements-2.js |
| previewFor | 3717 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3742 | 9 | — | 0090-elements-2.js |
| previewRefs | 3754 | 9 | — | 0090-elements-2.js |
| runPreview | 3763 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3800 | 16 | — | 0090-elements-2.js |
| shownText | 3817 | 6 | — | 0090-elements-2.js |
| displayResult | 3823 | 6 | — | 0090-elements-2.js |
| copyResultText | 3831 | 5 | — | 0090-elements-2.js |
| latexOf | 3839 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3873 | 20 | — | 0090-elements-2.js |
| ungroupText | 3895 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3901 | 4 | — | 0090-elements-2.js |
| resultText | 3905 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3916 | 40 | — | 0090-elements-2.js |
| supText | 3969 | 1 | — | 0090-elements-2.js |
| topApprox | 3971 | 13 | — | 0090-elements-2.js |
| resultLines | 3985 | 7 | — | 0090-elements-2.js |
| hasUnits | 3993 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3999 | 7 | — | 0090-elements-2.js |
| numberNodes | 4009 | 41 | — | 0090-elements-2.js |
| plainInto | 4051 | 14 | — | 0090-elements-2.js |
| groupText | 4071 | 14 | — | 0090-elements-2.js |
| mathWords | 4089 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4153 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4184 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4221 | 7 | — | 0090-elements-2.js |
| showResult | 4228 | 20 | — | 0090-elements-2.js |
| showReply | 4248 | 1 | — | 0090-elements-2.js |
| fitLines | 4251 | 33 | — | 0090-elements-2.js |
| isMathWord | 4287 | 1 | — | 0090-elements-2.js |
| mathResult | 4290 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4430 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4431 | 6 | — | 0090-elements-2.js |
| localMessage | 4437 | 13 | — | 0090-elements-2.js |
| sayable | 4458 | 1 | — | 0090-elements-2.js |
| POLE | 4459 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4460 | 1 | — | 0090-elements-2.js |
| typedCall | 4462 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4466 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4477 | 1 | — | 0100-giac-1.js |
| casKind | 4481 | 4 | — | 0100-giac-1.js |
| lateReply | 4485 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4487 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4498 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4499 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4509 | 7 | — | 0100-giac-1.js |
| casHint | 4517 | 13 | — | 0100-giac-1.js |
| casLoad | 4533 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4537 | 9 | — | 0100-giac-1.js |
| casFailText | 4548 | 1 | — | 0100-giac-1.js |
| casPlain | 4555 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4556 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4561 | 6 | — | 0100-giac-1.js |
| casChecks | 4570 | 1 | — | 0100-giac-1.js |
| casSame | 4571 | 1 | — | 0100-giac-1.js |
| casClose | 4571 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4572 | 1 | — | 0100-giac-1.js |
| casCheck | 4572 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4579 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4609 | 21 | — | 0100-giac-1.js |
| casAngled | 4635 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4641 | 12 | — | 0100-giac-1.js |
| casSigned | 4656 | 9 | — | 0100-giac-1.js |
| casTry | 4666 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4812 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4835 | 64 | — | 0100-giac-1.js |
| whyNone | 4900 | 6 | — | 0100-giac-1.js |
| topArgs | 4907 | 10 | — | 0100-giac-1.js |
| orderNote | 4919 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4922 | 1 | — | 0100-giac-1.js |
| engineForm | 4923 | 1 | — | 0100-giac-1.js |
| exactAgain | 4934 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4945 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4983 | 15 | — | 0100-giac-1.js |
| quantityName | 4998 | 1 | — | 0100-giac-1.js |
| dimText | 5000 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5012 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5017 | 25 | — | 0100-giac-1.js |
| showPreview | 5050 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5062 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5063 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5064 | 36 | — | 0100-giac-1.js |
| inchHint | 5103 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5114 | 1 | — | 0100-giac-1.js |
| symbolNote | 5117 | 21 | — | 0100-giac-1.js |
| inchNote | 5138 | 11 | — | 0100-giac-1.js |
| cutMessage | 5150 | 6 | — | 0100-giac-1.js |
| commit | 5174 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5190 | 3 | — | 0100-giac-1.js |
| commitWork | 5193 | 266 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5474 | 1 | — | 0100-giac-1.js |
| keptStale | 5475 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5477 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5481 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5491 | 12 | — | 0100-giac-1.js |
| keepLine | 5503 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5544 | 20 | — | 0100-giac-1.js |
| releaseKept | 5566 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5598 | 1 | — | 0100-giac-1.js |
| keptCut | 5605 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5656 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5681 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5691 | 16 | — | 0100-giac-1.js |
| definitionMade | 5707 | 24 | — | 0100-giac-1.js |
| setInput | 5731 | 12 | — | 0100-giac-1.js |
| hasAns | 5749 | 1 | — | 0110-giac-2.js |
| ansResolved | 5750 | 14 | — | 0110-giac-2.js |
| ansAgain | 5769 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5793 | 7 | — | 0110-giac-2.js |
| announce | 5825 | 7 | — | 0110-giac-2.js |
| formBoxes | 5858 | 1 | — | 0110-giac-2.js |
| cfRow | 5860 | 1 | — | 0110-giac-2.js |
| cfCol | 5861 | 1 | — | 0110-giac-2.js |
| cfOp | 5862 | 1 | — | 0110-giac-2.js |
| cfBig | 5863 | 1 | — | 0110-giac-2.js |
| cfT | 5864 | 1 | — | 0110-giac-2.js |
| cfLbl | 5865 | 1 | — | 0110-giac-2.js |
| textWidth | 5965 | 1 | — | 0110-giac-2.js |
| cfTeX | 5967 | 1 | — | 0110-giac-2.js |
| renderTeX | 5968 | 4 | — | 0110-giac-2.js |
| scanBox | 5976 | 11 | — | 0110-giac-2.js |
| boxText | 5988 | 5 | — | 0110-giac-2.js |
| asUnknown | 5996 | 5 | — | 0110-giac-2.js |
| formUnknown | 6004 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6006 | 9 | — | 0110-giac-2.js |
| formVar | 6016 | 5 | — | 0110-giac-2.js |
| formValue | 6021 | 10 | — | 0110-giac-2.js |
| eqNames | 6032 | 4 | — | 0110-giac-2.js |
| countEq | 6036 | 1 | — | 0110-giac-2.js |
| formProblems | 6038 | 36 | — | 0110-giac-2.js |
| formMissing | 6075 | 9 | — | 0110-giac-2.js |
| openForm | 6085 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6208 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6270 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6294 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6344 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6348 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6383 | 7 | — | 0110-giac-2.js |
| showCellPos | 6390 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6395 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6424 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6434 | 1 | — | 0110-giac-2.js |
| buildEquations | 6435 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6469 | 2 | — | 0110-giac-2.js |
| removeEquation | 6471 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6482 | 6 | — | 0110-giac-2.js |
| eqSide | 6489 | 5 | — | 0110-giac-2.js |
| solveExpr | 6494 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6508 | 4 | — | 0110-giac-2.js |
| closeForm | 6512 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6524 | 4 | — | 0110-giac-2.js |
| focusBox | 6531 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6540 | 11 | — | 0110-giac-2.js |
| formEnter | 6554 | 17 | — | 0110-giac-2.js |
| formChanged | 6571 | 68 | — | 0110-giac-2.js |
| revealResult | 6643 | 14 | — | 0110-giac-2.js |
| formInsert | 6658 | 17 | — | 0110-giac-2.js |
| formCalculate | 6675 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6708 | 8 | — | 0110-giac-2.js |
| formRestore | 6716 | 8 | — | 0110-giac-2.js |
| formRemember | 6725 | 19 | — | 0110-giac-2.js |
| keepDraft | 6747 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6752 | 5 | — | 0110-giac-2.js |
| formStep | 6758 | 14 | — | 0110-giac-2.js |
| formClear | 6772 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6783 | 23 | — | 0110-giac-2.js |
| matrixCells | 6807 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6817 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6830 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6847 | 11 | — | 0110-giac-2.js |
| pasteValue | 6860 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6868 | 10 | — | 0110-giac-2.js |
| pastedValues | 6879 | 12 | — | 0110-giac-2.js |
| pasteText | 6893 | 6 | — | 0110-giac-2.js |
| clipApi | 6902 | 1 | — | 0110-giac-2.js |
| clipShow | 6905 | 4 | — | 0110-giac-2.js |
| clipLook | 6909 | 8 | — | 0110-giac-2.js |
| clipPaste | 6917 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6930 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6997 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7006 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7035 | 27 | — | 0110-giac-2.js |
| parseBlock | 7062 | 17 | — | 0110-giac-2.js |
| formPaste | 7079 | 42 | — | 0110-giac-2.js |
| splitTop | 7123 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7134 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7177 | 9 | — | 0110-giac-2.js |
| hasX | 7192 | 1 | — | 0110-giac-2.js |
| r6 | 7193 | 1 | — | 0110-giac-2.js |
| eqVars | 7194 | 4 | — | 0110-giac-2.js |
| formGraphable | 7198 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7218 | 12 | — | 0110-giac-2.js |
| around | 7230 | 1 | — | 0110-giac-2.js |
| pairText | 7231 | 1 | — | 0110-giac-2.js |
| formGraph | 7232 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7316 | 11 | — | 0120-giac-3.js |
| plotSystem | 7328 | 15 | — | 0120-giac-3.js |
| matrixRows | 7354 | 15 | — | 0120-giac-3.js |
| graphRoute | 7369 | 39 | — | 0120-giac-3.js |
| graphOf | 7408 | 23 | — | 0120-giac-3.js |
| graphLabel | 7432 | 2 | — | 0120-giac-3.js |
| plottable | 7439 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7448 | 1 | — | 0120-giac-3.js |
| beforeClose | 7450 | 4 | — | 0120-giac-3.js |
| selectBox | 7456 | 17 | — | 0120-giac-3.js |
| firstPart | 7475 | 1 | — | 0120-giac-3.js |
| referenceParts | 7489 | 1 | — | 0120-giac-3.js |
| referenceText | 7490 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7491 | 1 | — | 0120-giac-3.js |
| lineRefs | 7493 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7494 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7521 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7542 | 22 | — | 0120-giac-3.js |
| putAns | 7568 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7579 | 1 | — | 0120-giac-3.js |
| isOwnName | 7590 | 1 | — | 0120-giac-3.js |
| ansApart | 7591 | 1 | — | 0120-giac-3.js |
| ansFixed | 7592 | 12 | — | 0120-giac-3.js |
| ansNot | 7604 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7618 | 1 | — | 0120-giac-3.js |
| hasConstant | 7649 | 4 | — | 0120-giac-3.js |
| rowValue | 7654 | 9 | — | 0120-giac-3.js |
| insertText | 7666 | 1 | — | 0120-giac-3.js |
| wrapValue | 7667 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7670 | 7 | — | 0120-giac-3.js |
| roundHowText | 7678 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7684 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7690 | 1 | — | 0120-giac-3.js |
| sureZeros | 7695 | 5 | — | 0120-giac-3.js |
| farFrom | 7701 | 8 | — | 0120-giac-3.js |
| halfUlp | 7710 | 1 | — | 0120-giac-3.js |
| keptValue | 7718 | 8 | — | 0120-giac-3.js |
| applyUnc | 7728 | 1 | — | 0120-giac-3.js |
| settlePM | 7733 | 1 | — | 0120-giac-3.js |
| settleUnc | 7738 | 23 | — | 0120-giac-3.js |
| pmRight | 7778 | 1 | — | 0120-giac-3.js |
| lossKind | 7779 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7794 | 1 | — | 0120-giac-3.js |
| lossFound | 7798 | 18 | — | 0120-giac-3.js |
| settleLoss | 7818 | 35 | — | 0120-giac-3.js |
| lossPreview | 7855 | 6 | — | 0120-giac-3.js |
| decParts | 7863 | 1 | — | 0120-giac-3.js |
| sigDigits | 7865 | 1 | — | 0120-giac-3.js |
| roundSig | 7867 | 1 | — | 0120-giac-3.js |
| decAgree | 7869 | 1 | — | 0120-giac-3.js |
| curPrecision | 7871 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7875 | 1 | — | 0120-giac-3.js |
| ansBack | 7891 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7909 | 1 | — | 0120-giac-3.js |
| bigGet | 7915 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7918 | 1 | — | 0120-giac-3.js |
| bigTried | 7919 | 1 | — | 0120-giac-3.js |
| hpGet | 7920 | 1 | — | 0120-giac-3.js |
| selUnc | 7924 | 5 | — | 0120-giac-3.js |
| lineUsable | 7930 | 1 | — | 0120-giac-3.js |
| refApprox | 7932 | 7 | — | 0120-giac-3.js |
| refineRefs | 7943 | 36 | — | 0120-giac-3.js |
| askExact | 7985 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7993 | 10 | — | 0120-giac-3.js |
| knowSure | 8005 | 26 | — | 0120-giac-3.js |
| sureRefs | 8032 | 6 | — | 0120-giac-3.js |
| lineAgain | 8043 | 1 | — | 0120-giac-3.js |
| ungrouped | 8044 | 1 | — | 0120-giac-3.js |
| bigExact | 8045 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8086 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8098 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8104 | 4 | — | 0120-giac-3.js |
| insertResult | 8109 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8147 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8156 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8158 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8164 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8165 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8173 | 1 | — | 0120-giac-3.js |
| renderHistory | 8181 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8220 | 4 | — | 0120-giac-3.js |
| drawOlder | 8224 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8239 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8243 | 12 | — | 0120-giac-3.js |
| historyItem | 8256 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8319 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8345 | 16 | — | 0120-giac-3.js |
| oneItems | 8368 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8369 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8370 | 11 | — | 0120-giac-3.js |
| oneLines | 8381 | 14 | — | 0120-giac-3.js |
| edgeFade | 8397 | 6 | — | 0120-giac-3.js |
| fadeSel | 8407 | 1 | — | 0120-giac-3.js |
| fadesIn | 8408 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8421 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8433 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8463 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8515 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8516 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8524 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8559 | 1 | — | 0120-giac-3.js |
| historyMenu | 8560 | 93 | — | 0120-giac-3.js |
| functionOfX | 8656 | 8 | — | 0120-giac-3.js |
| outerParens | 8665 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8684 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8743 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8753 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8763 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8776 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8780 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8792 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8794 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8807 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8810 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8830 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8836 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8837 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8844 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8874 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8875 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8879 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8897 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9015 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9062 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9253 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9315 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9350 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9371 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10485 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10499 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10502 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10508 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10509 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10526 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10530 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10531 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10543 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10553 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10615 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10655 | 129 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10785 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10827 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10834 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10835 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10847 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10848 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10849 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10850 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10856 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10882 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10891 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10957 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10999 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11008 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11017 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11026 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11036 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 11050 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11066 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11071 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11083 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11084 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11086 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11089 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11095 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11108 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11109 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11111 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11118 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11136 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11147 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11152 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11166 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11182 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11189 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11197 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11198 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11247 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11249 | 39 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11293 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11311 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11319 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11340 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11341 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11354 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11370 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11404 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11418 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11425 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11426 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11438 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11443 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11603 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11613 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11631 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11640 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11661 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11667 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11688 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11694 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11704 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11719 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11751 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11756 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11795 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11825 | 4 | — | 0150-a-line-of-the.js |
| layers | 11829 | 17 | — | 0150-a-line-of-the.js |
| panel | 11848 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11893 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 11968 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11976 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11997 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12002 | 14 | — | 0160-examples.js |
| runStarter | 12016 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12026 | 1 | — | 0160-examples.js |
| useExample | 12168 | 5 | — | 0160-examples.js |
| openExamples | 12173 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12207 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12247 | 7 | — | 0170-catalogs.js |
| catName | 12291 | 1 | — | 0170-catalogs.js |
| openCatalog | 12410 | 73 | — | 0170-catalogs.js |
| localName | 12488 | 6 | — | 0170-catalogs.js |
| catalogRow | 12494 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12535 | 11 | — | 0170-catalogs.js |
| useItem | 12546 | 5 | — | 0170-catalogs.js |
| unitText | 12588 | 5 | — | 0170-catalogs.js |
| loadSugData | 12593 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12600 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12628 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12644 | 15 | — | 0170-catalogs.js |
| unitsIn | 12661 | 14 | — | 0170-catalogs.js |
| unitNote | 12675 | 1 | — | 0170-catalogs.js |
| conversionChips | 12710 | 13 | — | 0170-catalogs.js |
| nameChips | 12725 | 40 | — | 0170-catalogs.js |
| unitCategory | 12766 | 4 | — | 0170-catalogs.js |
| showSuggest | 12770 | 11 | — | 0170-catalogs.js |
| applySuggest | 12782 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12803 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12845 | 62 | — | 0170-catalogs.js |
| argContext | 12913 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12931 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12968 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12996 | 1 | — | 0180-plot.js |
| topParts | 12998 | 12 | — | 0180-plot.js |
| topEquals | 13011 | 9 | — | 0180-plot.js |
| polarText | 13021 | 1 | — | 0180-plot.js |
| lineItems | 13023 | 28 | — | 0180-plot.js |
| equal2dKey | 13055 | 1 | — | 0180-plot.js |
| equal2dFor | 13056 | 9 | — | 0180-plot.js |
| plotItems | 13065 | 7 | — | 0180-plot.js |
| itemDefines | 13075 | 1 | — | 0180-plot.js |
| boxKind | 13090 | 1 | — | 0180-plot.js |
| tRange | 13092 | 1 | — | 0180-plot.js |
| sampleCurve | 13094 | 27 | — | 0180-plot.js |
| marchCells | 13123 | 48 | — | 0180-plot.js |
| gridAxis | 13171 | 1 | — | 0180-plot.js |
| computeImplicit | 13173 | 50 | — | 0180-plot.js |
| implicitWindow | 13224 | 8 | — | 0180-plot.js |
| shownExpr | 13235 | 1 | — | 0180-plot.js |
| setItems | 13236 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13276 | 1 | — | 0190-sliders.js |
| sliderLetters | 13278 | 10 | — | 0190-sliders.js |
| withSliders | 13289 | 4 | — | 0190-sliders.js |
| sliderOf | 13296 | 9 | — | 0190-sliders.js |
| sliderSet | 13305 | 5 | — | 0190-sliders.js |
| sliderValues | 13310 | 5 | — | 0190-sliders.js |
| sliderShown | 13315 | 1 | — | 0190-sliders.js |
| sliderBox | 13318 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13446 | 22 | — | 0190-sliders.js |
| sliderGif | 13470 | 39 | — | 0190-sliders.js |
| frameWithBand | 13510 | 12 | — | 0190-sliders.js |
| closedCurve | 13524 | 6 | — | 0190-sliders.js |
| selfCrossings | 13536 | 35 | — | 0190-sliders.js |
| crossesItself | 13571 | 38 | — | 0190-sliders.js |
| overlapShare | 13612 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13648 | 1 | — | 0190-sliders.js |
| curveValue | 13649 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13665 | 23 | — | 0190-sliders.js |
| computeCurves | 13688 | 12 | — | 0190-sliders.js |
| curvesBox | 13701 | 8 | — | 0190-sliders.js |
| drawCurves | 13709 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13729 | 10 | — | 0190-sliders.js |
| openPlot | 13739 | 204 | — | 0190-sliders.js |
| openPlotWith | 13951 | 30 | — | 0190-sliders.js |
| askEngine | 13986 | 4 | — | 0190-sliders.js |
| askNumber | 13995 | 4 | — | 0190-sliders.js |
| askText | 14001 | 1 | — | 0190-sliders.js |
| withoutC | 14005 | 8 | — | 0190-sliders.js |
| applyPending | 14014 | 45 | — | 0190-sliders.js |
| compute | 14059 | 98 | — | 0190-sliders.js |
| autoView | 14157 | 50 | — | 0190-sliders.js |
| ctlRoom | 14208 | 4 | — | 0190-sliders.js |
| withoutRoom | 14213 | 5 | — | 0190-sliders.js |
| gifRoom | 14219 | 5 | — | 0190-sliders.js |
| niceStep | 14224 | 6 | — | 0190-sliders.js |
| fmt | 14231 | 7 | — | 0190-sliders.js |
| gridValues | 14240 | 8 | — | 0190-sliders.js |
| viewOk | 14249 | 4 | — | 0190-sliders.js |
| draw | 14253 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14364 | 27 | — | 0190-sliders.js |
| shortValue | 14393 | 10 | — | 0190-sliders.js |
| zoom | 14403 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14434 | 134 | — | 0190-sliders.js |
| showPoint | 14568 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14594 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14642 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14643 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14648 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14664 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14668 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14669 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14684 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14713 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14723 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14744 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14796 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14800 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14801 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14803 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14807 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14818 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14829 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14839 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14865 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14881 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14902 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14909 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14916 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14935 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14953 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14955 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14968 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14995 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14997 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15002 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15015 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15023 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15025 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15045 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15068 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15074 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15081 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 15100 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15131 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15143 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15156 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15158 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15163 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15169 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15170 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15172 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15173 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15180 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15191 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15219 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15287 | 62 | — | 0230-area.js |
| syncAreaBox | 15350 | 8 | — | 0230-area.js |
| setAreaOpen | 15360 | 11 | — | 0230-area.js |
| revToggled | 15373 | 11 | — | 0230-area.js |
| revFailed | 15392 | 6 | — | 0230-area.js |
| revLit | 15398 | 1 | — | 0230-area.js |
| revTo3d | 15399 | 25 | — | 0230-area.js |
| revHint | 15426 | 13 | — | 0230-area.js |
| revReady | 15441 | 7 | — | 0230-area.js |
| buildShapes | 15452 | 27 | — | 0230-area.js |
| buildShapes2d | 15479 | 1 | — | 0230-area.js |
| drawShape2d | 15482 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15494 | 23 | — | 0230-area.js |
| areaG | 15517 | 1 | — | 0230-area.js |
| areaTyped | 15521 | 1 | — | 0230-area.js |
| areaPairChanged | 15522 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15594 | 16 | — | 0230-area.js |
| findCrossings | 15614 | 35 | — | 0230-area.js |
| crossingsOver | 15652 | 12 | — | 0230-area.js |
| niceNumber | 15666 | 14 | — | 0230-area.js |
| short | 15680 | 1 | — | 0230-area.js |
| splitRoots | 15682 | 8 | — | 0230-area.js |
| computeArea | 15693 | 11 | — | 0230-area.js |
| areaNotDrawn | 15705 | 10 | — | 0230-area.js |
| areaKey | 15716 | 4 | — | 0230-area.js |
| showAreaMode | 15720 | 7 | — | 0230-area.js |
| setAreaMode | 15727 | 11 | — | 0230-area.js |
| revealArea | 15739 | 9 | — | 0230-area.js |
| computeAreaOnly | 15749 | 75 | — | 0230-area.js |
| seriesY | 15826 | 11 | — | 0230-area.js |
| drawArea | 15837 | 88 | — | 0230-area.js |
| fmtK | 15926 | 5 | — | 0230-area.js |
| revState | 15932 | 4 | — | 0230-area.js |
| revUndoable | 15936 | 12 | — | 0230-area.js |
| revRestore | 15948 | 7 | — | 0230-area.js |
| revOpen | 15956 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15975 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15976 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15978 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15983 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15995 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15998 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 16013 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 16047 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 16054 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 16062 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 16083 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 16093 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 16097 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16152 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16154 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16292 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16319 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16402 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16548 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16580 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16593 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16609 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16610 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16612 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16624 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16637 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16644 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16648 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16659 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16865 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16882 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 17047 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 17065 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 17068 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 17092 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17112 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17119 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17144 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17157 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17223 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17336 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17371 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17384 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17414 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17436 | 1 | — | 0260-volume.js |
| shapeTo3d | 17438 | 7 | — | 0260-volume.js |
| buildVolume3d | 17445 | 143 | — | 0260-volume.js |
| volumeAuto | 17590 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17602 | 6 | — | 0260-volume.js |
| drawSphere | 17610 | 26 | — | 0260-volume.js |
| clearVolume | 17637 | 8 | — | 0260-volume.js |
| setVolumeShade | 17647 | 15 | — | 0260-volume.js |
| solidNow | 17670 | 7 | — | 0260-volume.js |
| showSolidValues | 17677 | 17 | — | 0260-volume.js |
| solidRefresh | 17695 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17700 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17707 | 30 | — | 0260-volume.js |
| volumeSetup | 17738 | 10 | — | 0260-volume.js |
| realRegion | 17758 | 10 | — | 0260-volume.js |
| findRealRegion | 17768 | 58 | — | 0260-volume.js |
| signChanges | 17827 | 9 | — | 0260-volume.js |
| polar | 17836 | 1 | — | 0260-volume.js |
| regionExpr | 17839 | 6 | — | 0260-volume.js |
| regionNumeric | 17847 | 10 | — | 0260-volume.js |
| regionDigits | 17858 | 1 | — | 0260-volume.js |
| regionExact | 17864 | 1 | — | 0260-volume.js |
| regionIntegral | 17867 | 9 | — | 0260-volume.js |
| aboutValue | 17877 | 1 | — | 0260-volume.js |
| computeVolume | 17880 | 32 | — | 0260-volume.js |
| encOffer | 17915 | 9 | — | 0260-volume.js |
| computeSurface | 17926 | 64 | — | 0260-volume.js |
| encD | 18013 | 1 | — | 0260-volume.js |
| encGrid | 18015 | 5 | — | 0260-volume.js |
| encParts | 18021 | 22 | — | 0260-volume.js |
| encEdge | 18045 | 14 | — | 0260-volume.js |
| nearSimples | 18060 | 12 | — | 0260-volume.js |
| nearSimple | 18072 | 1 | — | 0260-volume.js |
| shiftSq | 18074 | 1 | — | 0260-volume.js |
| encValues | 18076 | 1 | — | 0260-volume.js |
| encRound | 18078 | 39 | — | 0260-volume.js |
| encRect | 18119 | 33 | — | 0260-volume.js |
| encSum | 18154 | 28 | — | 0260-volume.js |
| encNumeric | 18184 | 6 | — | 0260-volume.js |
| encText | 18191 | 12 | — | 0260-volume.js |
| encExpr | 18205 | 13 | — | 0260-volume.js |
| encIntegral | 18220 | 20 | — | 0260-volume.js |
| encRegion | 18243 | 34 | — | 0260-volume.js |
| computeEnclosed | 18278 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18368 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18369 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18382 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18394 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18415 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18417 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18517 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18590 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18607 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18607 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18609 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18616 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18631 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18639 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18645 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18679 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18689 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18701 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18785 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18791 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18800 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18879 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18881 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18890 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18915 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18946 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 19012 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 19032 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 19045 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 19056 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 19057 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 19063 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 19121 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 19122 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 19122 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 19123 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 19124 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 19125 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 19126 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 19163 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19177 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19178 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19184 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19208 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19217 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19252 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19259 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19262 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19269 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19287 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19291 | 16 | — | 0290-3d-plot-1.js |
| keptLines | 19317 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19324 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19329 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19330 | 184 | — | 0290-3d-plot-1.js |
| zRange3d | 19515 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19528 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19578 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19586 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19602 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19636 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19654 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19655 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19662 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19668 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19680 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19685 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19700 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19719 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19740 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19790 | 10 | — | 0290-3d-plot-1.js |
| labText | 19801 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19804 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19805 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19816 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19831 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19836 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19855 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19870 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19899 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19901 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19903 | 1 | — | 0290-3d-plot-1.js |
| digits | 19905 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19915 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19919 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19926 | 29 | — | 0290-3d-plot-1.js |
| digText | 19956 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19965 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19967 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19969 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19973 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19985 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 20065 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 20074 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 20090 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 20097 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20270 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20297 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20326 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20347 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20359 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20372 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20385 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20443 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20446 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20475 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20553 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20584 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20625 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20670 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20677 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20683 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20692 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20697 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20703 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20704 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20705 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20709 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20710 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20711 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20719 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20771 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20795 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20852 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20882 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20915 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20939 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20946 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 21005 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 21012 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21223 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21242 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21285 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21288 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21289 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21291 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21295 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21301 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21416 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21465 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21485 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21620 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21633 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21690 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21811 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21976 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 22019 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22220 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22241 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22243 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22254 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22273 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22304 | 1 | — | 0310-3d-plot-3.js |
| pp | 22306 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22309 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22316 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22326 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22333 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22371 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22411 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22419 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22426 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22456 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22458 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22465 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22482 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22496 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22571 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22686 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22756 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22785 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22838 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22863 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22922 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22934 | 251 | — | 0310-3d-plot-3.js |
| modelData | 23186 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23190 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23977 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23990 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 24011 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 24042 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24262 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24263 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24265 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24274 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24275 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24277 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24280 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24281 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24287 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24298 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24299 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24312 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24345 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24359 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24379 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24402 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24426 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24447 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24462 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24482 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24508 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24518 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24542 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24555 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24581 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 25118 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 25124 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 25126 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 25145 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25203 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25207 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25213 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25221 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25233 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25439 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25442 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25445 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25446 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25447 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25473 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25480 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25492 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25501 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25521 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25544 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25550 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25554 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25573 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25611 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25655 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25689 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25691 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25692 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25698 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25700 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25712 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25725 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25737 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25748 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25767 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25780 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25802 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25809 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25821 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25826 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25871 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25899 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25914 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25951 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 26019 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26239 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26264 | 14 | — | 0380-user-definitions.js |
| noteNames | 26279 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26298 | 8 | — | 0380-user-definitions.js |
| noArgument | 26307 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26308 | 27 | — | 0380-user-definitions.js |
| renameDef | 26339 | 9 | — | 0380-user-definitions.js |
| defsNow | 26349 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26355 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26371 | 1 | — | 0380-user-definitions.js |
| openDefs | 26372 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26518 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26526 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26545 | 9 | — | 0390-exchange-rates.js |
| openRates | 26554 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26588 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26598 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26599 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26608 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26619 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26629 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26673 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26694 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26706 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26719 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26732 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26733 | 28 | — | 0400-history-search-selection.js |
| selKey | 26766 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26767 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26791 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26816 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26824 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26853 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26861 | 12 | — | 0400-history-search-selection.js |
| selMore | 26873 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26946 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26951 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26963 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26964 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26980 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26989 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 27014 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 27039 | 12 | — | 0410-memory-keys.js |
| memDecimal | 27053 | 7 | — | 0410-memory-keys.js |
| showMemory | 27060 | 10 | — | 0410-memory-keys.js |
| memOp | 27076 | 18 | memory | 0410-memory-keys.js |
| memRecall | 27094 | 3 | — | 0410-memory-keys.js |
| memAdd | 27099 | 27 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 27165 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 27170 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 27187 | 9 | — | 0420-what-is-new.js |
| newsOlder | 27197 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27203 | 5 | — | 0420-what-is-new.js |
| closeNews | 27210 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27211 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27262 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27285 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27286 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27289 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27300 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27302 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27331 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27341 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27346 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27355 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27405 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27407 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27423 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27432 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27441 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27459 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27481 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27499 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27508 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27525 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27528 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27534 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27543 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27553 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27564 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27588 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27609 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27610 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27624 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27630 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27636 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27651 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27755 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27762 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27790 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27796 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27805 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27812 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27819 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27821 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27827 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27832 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27837 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27838 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27839 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27848 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27853 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27864 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27871 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27895 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27898 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27915 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27946 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27953 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27956 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27959 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27963 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27974 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27993 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28212 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28230 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28232 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28240 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28243 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28252 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28259 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28266 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28294 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28295 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28299 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28311 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28325 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28387 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28420 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28508 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28521 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28554 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28618 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28620 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28658 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28665 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28667 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28668 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28670 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28670 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28672 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28674 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28677 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28681 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28683 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28684 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28685 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28687 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28689 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28702 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28706 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28707 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28711 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28770 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28780 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28790 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28888 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28962 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 29011 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 29085 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 29125 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 29131 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 29189 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 29196 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 29198 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29218 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29219 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29220 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29222 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29225 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29226 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29272 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29287 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29291 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29297 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29303 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29349 | 1 | — | 0450-conversion.js |
| fuelFrom | 29350 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29353 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29372 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29374 | 5 | — | 0460-statistics-1.js |
| statNum | 29380 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29395 | 5 | — | 0460-statistics-1.js |
| statVal | 29404 | 4 | — | 0460-statistics-1.js |
| statPlain | 29416 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29427 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29439 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29451 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29464 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29471 | 4 | — | 0460-statistics-1.js |
| statMedian | 29481 | 1 | — | 0460-statistics-1.js |
| statSum | 29485 | 5 | — | 0460-statistics-1.js |
| statOne | 29491 | 17 | — | 0460-statistics-1.js |
| allSame | 29511 | 1 | — | 0460-statistics-1.js |
| statLine | 29514 | 17 | — | 0460-statistics-1.js |
| statR2 | 29533 | 10 | — | 0460-statistics-1.js |
| statModels | 29544 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29661 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29674 | 21 | — | 0460-statistics-1.js |
| slipKey | 29723 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29725 | 155 | — | 0460-statistics-1.js |
| importDecode | 29895 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29912 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29933 | 7 | — | 0460-statistics-1.js |
| importParse | 29941 | 33 | — | 0460-statistics-1.js |
| importFailText | 29974 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29985 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 30000 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 30075 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 30099 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 30105 | 2 | — | 0460-statistics-1.js |
| noteWord | 30109 | 1 | — | 0460-statistics-1.js |
| noteUses | 30111 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 30125 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30799 | 9 | — | 0460-statistics-1.js |
| DISTS | 30809 | 7 | — | 0460-statistics-1.js |
| distCheck | 30818 | 7 | — | 0460-statistics-1.js |
| distPdf | 30826 | 14 | — | 0460-statistics-1.js |
| distMoments | 30861 | 7 | — | 0470-statistics-2.js |
| distRange | 30868 | 8 | — | 0470-statistics-2.js |
| distExpr | 30882 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30899 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30942 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30970 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30986 | 8 | — | 0470-statistics-2.js |
| tickNum | 30994 | 1 | — | 0470-statistics-2.js |
| binStep | 30998 | 10 | — | 0470-statistics-2.js |
| statPoly | 31009 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 31030 | 1 | — | 0470-statistics-2.js |
| fitLocked | 31032 | 1 | — | 0470-statistics-2.js |
| statsNow | 31038 | 1 | — | 0470-statistics-2.js |
| statsWith | 31045 | 7 | — | 0470-statistics-2.js |
| statOneDec | 31057 | 20 | — | 0470-statistics-2.js |
| statSqrt | 31080 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 31094 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31836 | 5 | — | 0470-statistics-2.js |
| convertPane | 31843 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31850 | 207 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32263 | 1 | — | 0480-tools-1.js |
| toolMatches | 32264 | 6 | — | 0480-tools-1.js |
| toolTexts | 32275 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32288 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32297 | 4 | — | 0480-tools-1.js |
| toolMoment | 32306 | 1 | — | 0480-tools-1.js |
| toolCopy | 32307 | 1 | — | 0480-tools-1.js |
| toolKeep | 32308 | 1 | — | 0480-tools-1.js |
| toolMemo | 32310 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32311 | 1 | — | 0480-tools-1.js |
| itApi | 32312 | 8 | — | 0480-tools-1.js |
| loadCAD | 32321 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32327 | 4 | — | 0480-tools-1.js |
| cadApi | 32331 | 12 | — | 0480-tools-1.js |
| openCAD | 32343 | 4 | — | 0480-tools-1.js |
| pickCad | 32349 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32374 | 8 | — | 0480-tools-1.js |
| cadArrived | 32382 | 26 | — | 0480-tools-1.js |
| loadAR | 32409 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32412 | 4 | — | 0480-tools-1.js |
| arApi | 32418 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32425 | 3 | — | 0480-tools-1.js |
| loadTech | 32431 | 4 | — | 0480-tools-1.js |
| jsonOf | 32435 | 1 | — | 0480-tools-1.js |
| techApi | 32436 | 23 | — | 0480-tools-1.js |
| openTech | 32459 | 3 | — | 0480-tools-1.js |
| addToolLine | 32464 | 14 | histPinned | 0480-tools-1.js |
| openToolLine | 32479 | 1 | — | 0480-tools-1.js |
| itKindOf | 32484 | 15 | — | 0480-tools-1.js |
| itWork | 32499 | 4 | — | 0480-tools-1.js |
| itPreview | 32504 | 8 | — | 0480-tools-1.js |
| itCommit | 32513 | 11 | — | 0480-tools-1.js |
| updateItBand | 32527 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32543 | 3 | — | 0480-tools-1.js |
| useTool | 32546 | 11 | — | 0480-tools-1.js |
| toolRow | 32557 | 5 | — | 0480-tools-1.js |
| openTools | 32562 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32628 | 2 | — | 0480-tools-1.js |
| PV | 32631 | 23 | — | 0480-tools-1.js |
| PHYS | 32656 | 144 | — | 0480-tools-1.js |
| sigDigits | 32801 | 8 | — | 0480-tools-1.js |
| sigRound | 32811 | 13 | — | 0480-tools-1.js |
| unitShow | 32825 | 1 | — | 0480-tools-1.js |
| supNum | 32826 | 1 | — | 0480-tools-1.js |
| unitDim | 32829 | 8 | — | 0480-tools-1.js |
| closedExpr | 32840 | 1 | — | 0480-tools-1.js |
| physValue | 32841 | 15 | — | 0480-tools-1.js |
| physParse | 32857 | 6 | — | 0480-tools-1.js |
| physSolve | 32864 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32905 | 187 | — | 0480-tools-1.js |
| PR_UNITS | 33100 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 33101 | 1 | — | 0480-tools-1.js |
| prRng | 33104 | 5 | — | 0480-tools-1.js |
| prGcd | 33109 | 1 | — | 0480-tools-1.js |
| prQ | 33110 | 1 | — | 0480-tools-1.js |
| prQtext | 33111 | 1 | — | 0480-tools-1.js |
| prPoly | 33114 | 9 | — | 0480-tools-1.js |
| prMake | 33124 | 75 | — | 0480-tools-1.js |
| prSteps | 33200 | 1 | — | 0480-tools-1.js |
| prAsk | 33201 | 6 | — | 0480-tools-1.js |
| prAnswer | 33208 | 8 | — | 0480-tools-1.js |
| prParts | 33217 | 7 | — | 0480-tools-1.js |
| prJudge | 33225 | 23 | — | 0480-tools-1.js |
| prHint | 33249 | 11 | — | 0480-tools-1.js |
| prRedo | 33260 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33261 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33262 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33266 | 2 | — | 0480-tools-1.js |
| prIsIT | 33268 | 1 | — | 0480-tools-1.js |
| prSub | 33269 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33270 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33271 | 76 | — | 0480-tools-1.js |
| prAskIT | 33347 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33373 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33385 | 18 | — | 0480-tools-1.js |
| prHintIT | 33404 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33432 | 32 | — | 0480-tools-1.js |
| itGoName | 33580 | 6 | — | 0490-tools-2.js |
| itGo | 33586 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33591 | 23 | — | 0490-tools-2.js |
| openITIndex | 33614 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33628 | 13 | — | 0490-tools-2.js |
| prPrint | 33641 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33651 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33761 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33845 | 1 | — | 0490-tools-2.js |
| cardOf | 33854 | 1 | — | 0490-tools-2.js |
| levelName | 33855 | 1 | — | 0490-tools-2.js |
| openLearn | 33856 | 30 | — | 0490-tools-2.js |
| cardGraph | 33887 | 37 | — | 0490-tools-2.js |
| cardExample | 33928 | 18 | — | 0490-tools-2.js |
| cardSection | 33946 | 1 | — | 0490-tools-2.js |
| symLearned | 33963 | 1 | — | 0490-tools-2.js |
| symDictInto | 33964 | 26 | — | 0490-tools-2.js |
| symExample | 33994 | 7 | — | 0490-tools-2.js |
| symSlider | 34002 | 28 | — | 0490-tools-2.js |
| openSymCard | 34031 | 25 | — | 0490-tools-2.js |
| openSymPractice | 34058 | 33 | — | 0490-tools-2.js |
| openCard | 34092 | 34 | — | 0490-tools-2.js |
| autoArgs | 34127 | 10 | — | 0490-tools-2.js |
| openAutoCard | 34137 | 27 | — | 0490-tools-2.js |
| keyWhere | 34168 | 8 | — | 0490-tools-2.js |
| howShown | 34176 | 1 | — | 0490-tools-2.js |
| howGo | 34177 | 1 | — | 0490-tools-2.js |
| howRow | 34178 | 9 | — | 0490-tools-2.js |
| cardForLine | 34188 | 24 | — | 0490-tools-2.js |
| cardKeys | 34213 | 1 | — | 0490-tools-2.js |
| cardHow | 34218 | 7 | — | 0490-tools-2.js |
| lsE | 34226 | 1 | — | 0490-tools-2.js |
| lsS | 34227 | 1 | — | 0490-tools-2.js |
| ownText | 34229 | 1 | — | 0490-tools-2.js |
| lessonFill | 34240 | 10 | — | 0490-tools-2.js |
| prHow | 34252 | 1 | — | 0490-tools-2.js |
| unitSheet | 34255 | 10 | — | 0490-tools-2.js |
| newestLine | 34268 | 1 | — | 0490-tools-2.js |
| openToolId | 34269 | 1 | — | 0490-tools-2.js |
| open3dTry | 34270 | 7 | — | 0490-tools-2.js |
| needLine | 34277 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34278 | 36 | — | 0490-tools-2.js |
| openAppCard | 34314 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34333 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34338 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34346 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34358 | 8 | — | 0500-lists.js |
| openLists | 34366 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34376 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34443 | 2 | — | 0510-result-actions.js |
| copyActs | 34445 | 1 | — | 0510-result-actions.js |
| valueSheet | 34446 | 6 | — | 0510-result-actions.js |
| resultSheet | 34460 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34473 | 7 | — | 0510-result-actions.js |
| keepResult | 34487 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34661 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34869 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34911 | 1 | — | 0520-settings.js |
| updateChips | 34912 | 12 | — | 0520-settings.js |
| fitBar | 34932 | 6 | — | 0520-settings.js |
| fitEntry | 34952 | 15 | — | 0520-settings.js |
| fieldInSight | 34968 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34978 | 10 | — | 0520-settings.js |
| precisionOther | 34989 | 6 | — | 0520-settings.js |
| cycle | 34995 | 7 | — | 0520-settings.js |
| quickNow | 35006 | 1 | — | 0520-settings.js |
| quickSheet | 35007 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 35029 | 6 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 35051 | 5 | — | 0530-about.js |
| shareApp | 35057 | 6 | — | 0530-about.js |
| sendFeedback | 35065 | 9 | — | 0530-about.js |
| openAbout | 35074 | 51 | — | 0530-about.js |
| loadLicenses | 35126 | 10 | — | 0530-about.js |
| openLicenses | 35136 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 35166 | 1 | — | 0540-pro.js |
| proPrompt | 35172 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 35209 | 5 | — | 0540-pro.js |
| openTerms | 35217 | 1 | — | 0540-pro.js |
| cautionLine | 35223 | 4 | — | 0540-pro.js |
| joinSentences | 35228 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35233 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35245 | 1 | — | 0540-pro.js |
| PRO_LINE | 35247 | 24 | — | 0540-pro.js |
| PRO_INFO | 35272 | 32 | — | 0540-pro.js |
| proFeatures | 35308 | 7 | — | 0540-pro.js |
| proIco | 35338 | 6 | — | 0540-pro.js |
| freeFeatures | 35345 | 6 | — | 0540-pro.js |
| openPro | 35351 | 7 | — | 0540-pro.js |
| proStrip | 35362 | 18 | — | 0540-pro.js |
| fillPro | 35380 | 78 | — | 0540-pro.js |
| buyPro | 35458 | 4 | — | 0540-pro.js |
| restorePro | 35462 | 5 | — | 0540-pro.js |
| proChanged | 35468 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35484 | 30 | — | 0550-export.js |
| plainNumber | 35519 | 4 | — | 0550-export.js |
| clearHistImport | 35531 | 4 | histImport | 0550-export.js |
| importHistory | 35535 | 6 | histImport | 0550-export.js |
| csvContext | 35556 | 6 | — | 0550-export.js |
| readContext | 35562 | 13 | — | 0550-export.js |
| mapSnapshot | 35575 | 1 | — | 0550-export.js |
| fitFormOk | 35580 | 1 | — | 0550-export.js |
| histArith | 35581 | 1 | — | 0550-export.js |
| histValueOk | 35582 | 1 | — | 0550-export.js |
| saysExact | 35585 | 1 | — | 0550-export.js |
| keptValueOk | 35586 | 1 | — | 0550-export.js |
| histDec | 35594 | 1 | — | 0550-export.js |
| histKindCell | 35602 | 1 | — | 0550-export.js |
| histValueCell | 35610 | 1 | — | 0550-export.js |
| histSolFits | 35613 | 9 | — | 0550-export.js |
| histValueFits | 35625 | 21 | — | 0550-export.js |
| histToolFromFile | 35650 | 15 | — | 0550-export.js |
| exprForm | 35669 | 1 | — | 0550-export.js |
| histKeyExpr | 35670 | 1 | — | 0550-export.js |
| histFromComma | 35672 | 7 | — | 0550-export.js |
| histFromFile | 35683 | 6 | — | 0550-export.js |
| histExprFromFile | 35692 | 4 | — | 0550-export.js |
| histMinute | 35698 | 1 | — | 0550-export.js |
| histFileSame | 35711 | 23 | — | 0550-export.js |
| histAnswerKey | 35737 | 6 | — | 0550-export.js |
| histSameLine | 35746 | 2 | — | 0550-export.js |
| renumberRead | 35752 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35767 | 6 | — | 0550-export.js |
| parseHistoryFile | 35774 | 94 | — | 0550-export.js |
| histCsvKey | 35893 | 1 | — | 0550-export.js |
| readHistoryFile | 35902 | 85 | histPinned | 0550-export.js |
| historyFileText | 35991 | 1 | — | 0550-export.js |
| exportHistory | 35994 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 36025 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 36030 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 36038 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 36048 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 36054 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 36063 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 36081 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 36111 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 36134 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 36141 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 36176 | 7 | — | 0570-back-pause.js |
| resetKeys | 36187 | 5 | — | 0570-back-pause.js |
| resetSheet | 36192 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 36217 | 12 | — | 0570-back-pause.js |
| undoReady | 36231 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36235 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36237 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36240 | 7 | — | 0570-back-pause.js |
| resetAll | 36247 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36277 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36286 | 23 | — | 0570-back-pause.js |
| defsOf | 36309 | 1 | — | 0570-back-pause.js |
| namesGone | 36311 | 10 | — | 0570-back-pause.js |
| putBackLater | 36324 | 7 | — | 0570-back-pause.js |
| lostSheet | 36333 | 10 | — | 0570-back-pause.js |
| resetUndo | 36343 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36404 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36413 | 4 | — | 0570-back-pause.js |
| plainObj | 36417 | 1 | — | 0570-back-pause.js |
| keptInner | 36419 | 1 | — | 0570-back-pause.js |
| nameOk | 36421 | 1 | — | 0570-back-pause.js |
| textOk | 36422 | 1 | — | 0570-back-pause.js |
| defVarOk | 36423 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36424 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36427 | 2 | — | 0570-back-pause.js |
| backupValue | 36430 | 57 | — | 0570-back-pause.js |
| backupCheck | 36490 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36539 | 4 | — | 0570-back-pause.js |
| utf8Size | 36564 | 10 | — | 0570-back-pause.js |
| megabytes | 36574 | 1 | — | 0570-back-pause.js |
| groupedInt | 36575 | 1 | — | 0570-back-pause.js |
| backupOver | 36577 | 35 | — | 0570-back-pause.js |
| backupData | 36613 | 24 | — | 0570-back-pause.js |
| backupExport | 36637 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36674 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36688 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36706 | 13 | — | 0570-back-pause.js |
| backupArrived | 36720 | 7 | — | 0570-back-pause.js |
| backupSheet | 36728 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36758 | 1 | — | 0570-back-pause.js |
| defineEach | 36760 | 13 | — | 0570-back-pause.js |
| backupApply | 36773 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36824 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36825 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36858 | 3 | — | 0580-boot.js |
| activeSkin | 36861 | 1 | — | 0580-boot.js |
| skinFace | 36863 | 6 | — | 0580-boot.js |
| openSettingAt | 36870 | 8 | — | 0580-boot.js |
| openThemes | 36879 | 5 | — | 0580-boot.js |
| closeSkinTip | 36889 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36890 | 21 | skinTip | 0580-boot.js |
| tellBars | 36914 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36924 | 7 | — | 0580-boot.js |
| addKeyHint | 36932 | 4 | — | 0580-boot.js |
| syncKeyHints | 36936 | 6 | — | 0580-boot.js |
| fitKeyHints | 36944 | 13 | — | 0580-boot.js |
| applyTheme | 36958 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36989 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 37013 | 19 | — | 0580-boot.js |
| chooseLanguage | 37035 | 5 | — | 0580-boot.js |
| langAutoLabel | 37041 | 5 | — | 0580-boot.js |
| langAutoNote | 37046 | 1 | — | 0580-boot.js |
| setLanguage | 37047 | 25 | — | 0580-boot.js |
| boot | 37096 | 29 | — | 0580-boot.js |
| startupMark | 37130 | 8 | — | 0580-boot.js |
| startEngine | 37138 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
