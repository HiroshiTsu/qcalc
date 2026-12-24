# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,954、ページの関数の一番上の関数 1,647、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22994 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30884 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29915 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24381 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5176 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22738 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25819 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27783 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34447 | 208 | settings | 0520-settings.js |
| openPlot | 13625 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31636 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16548 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25033 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21824 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32695 | 189 | tools | 0480-tools-1.js |
| openWhole | 8963 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19142 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20817 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19908 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16771 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21616 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11332 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29515 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26172 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32437 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16291 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17334 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4651 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16043 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14323 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11500 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2779 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28017 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10693 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2284 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2520 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26344 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8086 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2744 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26472 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29788 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 48 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12449 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36581 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5142 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5142 | 3 | 2 | commit, commitWork |
| skinTip | 36646 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1770 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1797 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1868 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1796 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5142 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11883 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12449 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35289 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3426 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2328 | 6 | 1 | foldKeys |
| dualKeys | 2284 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2239 | 4 | 1 | buildKeypad |
| digitsSeen | 27221 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34802 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2456 | 2 | 1 | progBand |
| previewTimer | 3426 | 2 | 1 | exprChanged |
| busyTimer | 5142 | 2 | 1 | commitWork |
| flashTimer | 5462 | 2 | 1 | flashRecorded |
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
| digitSpaces | 1105 | 23 | — | 0050-number-format.js |
| groupedRun | 1131 | 11 | — | 0050-number-format.js |
| barsProblem | 1145 | 5 | — | 0050-number-format.js |
| formatProblem | 1151 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1199 | 8 | — | 0060-pro.js |
| proOffered | 1207 | 1 | — | 0060-pro.js |
| hasPro | 1208 | 1 | — | 0060-pro.js |
| proGate | 1279 | 6 | — | 0060-pro.js |
| maxPrecision | 1285 | 1 | — | 0060-pro.js |
| try3dLeft | 1295 | 4 | — | 0060-pro.js |
| can3d | 1299 | 1 | — | 0060-pro.js |
| may3d | 1301 | 1 | — | 0060-pro.js |
| open3dOk | 1303 | 6 | — | 0060-pro.js |
| startTry3d | 1309 | 6 | — | 0060-pro.js |
| endTry3d | 1316 | 7 | — | 0060-pro.js |
| showTry3d | 1323 | 1 | — | 0060-pro.js |
| trycadLeft | 1328 | 1 | — | 0060-pro.js |
| trycadMark | 1332 | 1 | — | 0060-pro.js |
| trycadWasOn | 1333 | 1 | — | 0060-pro.js |
| cadOk | 1334 | 12 | — | 0060-pro.js |
| endTrycad | 1346 | 6 | — | 0060-pro.js |
| left3d | 1354 | 6 | — | 0060-pro.js |
| reviewApi | 1384 | 4 | — | 0060-pro.js |
| reviewRec | 1388 | 1 | — | 0060-pro.js |
| installTime | 1396 | 6 | — | 0060-pro.js |
| reviewWhy | 1403 | 22 | — | 0060-pro.js |
| reviewMoment | 1426 | 6 | — | 0060-pro.js |
| askReview | 1432 | 6 | — | 0060-pro.js |
| reviewNote | 1438 | 1 | — | 0060-pro.js |
| noteUse | 1444 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1449 | 9 | — | 0060-pro.js |
| reviewDone | 1459 | 7 | — | 0060-pro.js |
| decimalsOnly | 1473 | 1 | — | 0060-pro.js |
| optsFor | 1474 | 4 | — | 0060-pro.js |
| addNotes | 1481 | 4 | — | 0060-pro.js |
| exactBeside | 1488 | 4 | — | 0060-pro.js |
| plainerForms | 1492 | 17 | — | 0060-pro.js |
| engineOpts | 1509 | 7 | — | 0060-pro.js |
| timeLimit | 1539 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1557 | 14 | — | 0070-history.js |
| histLineCheck | 1597 | 16 | — | 0070-history.js |
| validAnsNo | 1613 | 1 | — | 0070-history.js |
| histNoOf | 1631 | 1 | — | 0070-history.js |
| numberLines | 1634 | 6 | histNo | 0070-history.js |
| ansSkip | 1649 | 1 | — | 0070-history.js |
| setAnsNos | 1658 | 4 | ansNos | 0070-history.js |
| ansOf | 1664 | 13 | — | 0070-history.js |
| ansFollowHistory | 1679 | 9 | — | 0070-history.js |
| ansOfNow | 1689 | 7 | — | 0070-history.js |
| keepAsAns | 1698 | 15 | — | 0070-history.js |
| ansNowIndex | 1714 | 6 | — | 0070-history.js |
| ansNowAt | 1721 | 6 | — | 0070-history.js |
| toAsk | 1742 | 1 | — | 0070-history.js |
| askUses | 1743 | 16 | — | 0070-history.js |
| saveHistoryNow | 1760 | 1 | — | 0070-history.js |
| trimHistory | 1763 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1822 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1828 | 1 | — | 0080-elements-1.js |
| histUser | 1829 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1830 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1856 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1871 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1882 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1904 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1910 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1929 | 1 | — | 0080-elements-1.js |
| pinchApply | 1932 | 9 | — | 0080-elements-1.js |
| freezeLong | 1945 | 9 | — | 0080-elements-1.js |
| thawLong | 1954 | 1 | — | 0080-elements-1.js |
| bindPinch | 1955 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2065 | 1 | — | 0080-elements-1.js |
| makeKey | 2104 | 45 | — | 0080-elements-1.js |
| bindPress | 2152 | 26 | — | 0080-elements-1.js |
| openVarPop | 2181 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2195 | 1 | — | 0080-elements-1.js |
| symPage | 2199 | 23 | — | 0080-elements-1.js |
| symFields | 2223 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2240 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2286 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2309 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2310 | 12 | — | 0080-elements-1.js |
| foldKeys | 2329 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2345 | 35 | — | 0080-elements-1.js |
| setPage | 2380 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2393 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2406 | 9 | — | 0080-elements-1.js |
| progOn | 2426 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2427 | 4 | — | 0080-elements-1.js |
| progType | 2432 | 7 | — | 0080-elements-1.js |
| progInt | 2440 | 5 | — | 0080-elements-1.js |
| progParts | 2445 | 11 | — | 0080-elements-1.js |
| progBand | 2457 | 10 | progEl | 0080-elements-1.js |
| progSave | 2467 | 1 | — | 0080-elements-1.js |
| rpnClean | 2483 | 10 | — | 0080-elements-1.js |
| rpnItem | 2494 | 8 | — | 0080-elements-1.js |
| rpnLine | 2503 | 1 | — | 0080-elements-1.js |
| rpnFill | 2505 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2512 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2519 | 1 | — | 0080-elements-1.js |
| rpnSave | 2521 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2522 | 1 | — | 0080-elements-1.js |
| rpnKey | 2526 | 7 | — | 0080-elements-1.js |
| rpnArg | 2536 | 14 | — | 0080-elements-1.js |
| rpnWork | 2553 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2563 | 1 | — | 0080-elements-1.js |
| rpnTake | 2564 | 15 | — | 0080-elements-1.js |
| rpnOp | 2579 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2604 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2615 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2626 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2632 | 7 | — | 0080-elements-1.js |
| rpnShown | 2643 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2656 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2687 | 6 | — | 0080-elements-1.js |
| progRefresh | 2694 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2699 | 37 | — | 0080-elements-1.js |
| offerUndo | 2745 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2750 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2768 | 8 | — | 0080-elements-1.js |
| tgt | 2780 | 1 | — | 0080-elements-1.js |
| targetChanged | 2781 | 1 | — | 0080-elements-1.js |
| boxSelected | 2783 | 1 | — | 0080-elements-1.js |
| insert | 2784 | 32 | — | 0080-elements-1.js |
| naturalKey | 2821 | 17 | — | 0080-elements-1.js |
| naturalMove | 2840 | 11 | — | 0080-elements-1.js |
| mlOn | 2859 | 1 | — | 0080-elements-1.js |
| mlSetup | 2870 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2901 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2903 | 1 | — | 0080-elements-1.js |
| mlFromField | 2907 | 22 | — | 0080-elements-1.js |
| mlPlain | 2929 | 6 | — | 0080-elements-1.js |
| mlChanged | 2937 | 11 | — | 0080-elements-1.js |
| mlText | 2948 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2949 | 2 | — | 0080-elements-1.js |
| mlWords | 2952 | 5 | — | 0080-elements-1.js |
| mlInsert | 2958 | 10 | — | 0080-elements-1.js |
| mlAction | 2969 | 8 | — | 0080-elements-1.js |
| action | 2977 | 91 | — | 0080-elements-1.js |
| toggleKeyboard | 3069 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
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
| sameAsNotation | 3534 | 9 | — | 0090-elements-2.js |
| mathMarks | 3546 | 9 | — | 0090-elements-2.js |
| naturalSource | 3558 | 8 | — | 0090-elements-2.js |
| revealAt | 3566 | 10 | — | 0090-elements-2.js |
| revealIn | 3577 | 5 | — | 0090-elements-2.js |
| inputNotes | 3614 | 74 | — | 0090-elements-2.js |
| withNotes | 3690 | 10 | — | 0090-elements-2.js |
| previewFor | 3702 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3727 | 9 | — | 0090-elements-2.js |
| previewRefs | 3739 | 9 | — | 0090-elements-2.js |
| runPreview | 3748 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3785 | 16 | — | 0090-elements-2.js |
| shownText | 3802 | 6 | — | 0090-elements-2.js |
| displayResult | 3808 | 6 | — | 0090-elements-2.js |
| copyResultText | 3816 | 5 | — | 0090-elements-2.js |
| latexOf | 3824 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3858 | 20 | — | 0090-elements-2.js |
| ungroupText | 3880 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3886 | 4 | — | 0090-elements-2.js |
| resultText | 3890 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3901 | 40 | — | 0090-elements-2.js |
| supText | 3954 | 1 | — | 0090-elements-2.js |
| topApprox | 3956 | 13 | — | 0090-elements-2.js |
| resultLines | 3970 | 7 | — | 0090-elements-2.js |
| hasUnits | 3978 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3984 | 7 | — | 0090-elements-2.js |
| numberNodes | 3994 | 41 | — | 0090-elements-2.js |
| plainInto | 4036 | 14 | — | 0090-elements-2.js |
| groupText | 4056 | 14 | — | 0090-elements-2.js |
| mathWords | 4074 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4138 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4169 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4206 | 7 | — | 0090-elements-2.js |
| showResult | 4213 | 20 | — | 0090-elements-2.js |
| showReply | 4233 | 1 | — | 0090-elements-2.js |
| fitLines | 4236 | 33 | — | 0090-elements-2.js |
| isMathWord | 4272 | 1 | — | 0090-elements-2.js |
| mathResult | 4275 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4415 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4416 | 6 | — | 0090-elements-2.js |
| localMessage | 4422 | 13 | — | 0090-elements-2.js |
| sayable | 4443 | 1 | — | 0090-elements-2.js |
| POLE | 4444 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4445 | 1 | — | 0090-elements-2.js |
| typedCall | 4447 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4451 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4462 | 1 | — | 0100-giac-1.js |
| casKind | 4466 | 4 | — | 0100-giac-1.js |
| lateReply | 4470 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4472 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4483 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4484 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4494 | 7 | — | 0100-giac-1.js |
| casHint | 4502 | 13 | — | 0100-giac-1.js |
| casLoad | 4518 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4522 | 9 | — | 0100-giac-1.js |
| casFailText | 4533 | 1 | — | 0100-giac-1.js |
| casPlain | 4540 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4541 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4546 | 6 | — | 0100-giac-1.js |
| casChecks | 4555 | 1 | — | 0100-giac-1.js |
| casSame | 4556 | 1 | — | 0100-giac-1.js |
| casClose | 4556 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4557 | 1 | — | 0100-giac-1.js |
| casCheck | 4557 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4564 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4594 | 21 | — | 0100-giac-1.js |
| casAngled | 4620 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4626 | 12 | — | 0100-giac-1.js |
| casSigned | 4641 | 9 | — | 0100-giac-1.js |
| casTry | 4651 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4797 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4820 | 64 | — | 0100-giac-1.js |
| whyNone | 4885 | 6 | — | 0100-giac-1.js |
| topArgs | 4892 | 10 | — | 0100-giac-1.js |
| orderNote | 4904 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4907 | 1 | — | 0100-giac-1.js |
| engineForm | 4908 | 1 | — | 0100-giac-1.js |
| exactAgain | 4919 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4930 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4968 | 15 | — | 0100-giac-1.js |
| quantityName | 4983 | 1 | — | 0100-giac-1.js |
| dimText | 4985 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4997 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5002 | 25 | — | 0100-giac-1.js |
| showPreview | 5035 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5047 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5048 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5049 | 36 | — | 0100-giac-1.js |
| inchHint | 5088 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5099 | 1 | — | 0100-giac-1.js |
| symbolNote | 5102 | 21 | — | 0100-giac-1.js |
| inchNote | 5123 | 11 | — | 0100-giac-1.js |
| cutMessage | 5135 | 6 | — | 0100-giac-1.js |
| commit | 5157 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5173 | 3 | — | 0100-giac-1.js |
| commitWork | 5176 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5456 | 1 | — | 0100-giac-1.js |
| keptStale | 5457 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5459 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5463 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5470 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5516 | 19 | — | 0100-giac-1.js |
| releaseKept | 5537 | 31 | kept | 0100-giac-1.js |
| keptCut | 5574 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5625 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5650 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5660 | 16 | — | 0100-giac-1.js |
| definitionMade | 5676 | 24 | — | 0100-giac-1.js |
| setInput | 5700 | 11 | — | 0100-giac-1.js |
| hasAns | 5717 | 1 | — | 0110-giac-2.js |
| ansResolved | 5718 | 14 | — | 0110-giac-2.js |
| ansAgain | 5737 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5761 | 7 | — | 0110-giac-2.js |
| announce | 5793 | 7 | — | 0110-giac-2.js |
| formBoxes | 5826 | 1 | — | 0110-giac-2.js |
| cfRow | 5828 | 1 | — | 0110-giac-2.js |
| cfCol | 5829 | 1 | — | 0110-giac-2.js |
| cfOp | 5830 | 1 | — | 0110-giac-2.js |
| cfBig | 5831 | 1 | — | 0110-giac-2.js |
| cfT | 5832 | 1 | — | 0110-giac-2.js |
| cfLbl | 5833 | 1 | — | 0110-giac-2.js |
| textWidth | 5933 | 1 | — | 0110-giac-2.js |
| cfTeX | 5935 | 1 | — | 0110-giac-2.js |
| renderTeX | 5936 | 4 | — | 0110-giac-2.js |
| scanBox | 5944 | 11 | — | 0110-giac-2.js |
| boxText | 5956 | 5 | — | 0110-giac-2.js |
| asUnknown | 5964 | 5 | — | 0110-giac-2.js |
| formUnknown | 5972 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5974 | 9 | — | 0110-giac-2.js |
| formVar | 5984 | 5 | — | 0110-giac-2.js |
| formValue | 5989 | 10 | — | 0110-giac-2.js |
| eqNames | 6000 | 4 | — | 0110-giac-2.js |
| countEq | 6004 | 1 | — | 0110-giac-2.js |
| formProblems | 6006 | 36 | — | 0110-giac-2.js |
| formMissing | 6043 | 9 | — | 0110-giac-2.js |
| openForm | 6053 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6176 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6238 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6262 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6312 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6316 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6351 | 7 | — | 0110-giac-2.js |
| showCellPos | 6358 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6363 | 26 | — | 0110-giac-2.js |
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
| resolveRefs | 7495 | 20 | — | 0120-giac-3.js |
| putAns | 7518 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7529 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7531 | 1 | — | 0120-giac-3.js |
| hasConstant | 7562 | 4 | — | 0120-giac-3.js |
| rowValue | 7567 | 9 | — | 0120-giac-3.js |
| insertText | 7579 | 1 | — | 0120-giac-3.js |
| wrapValue | 7580 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7583 | 7 | — | 0120-giac-3.js |
| roundHowText | 7591 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7597 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7603 | 1 | — | 0120-giac-3.js |
| sureZeros | 7608 | 5 | — | 0120-giac-3.js |
| farFrom | 7614 | 8 | — | 0120-giac-3.js |
| halfUlp | 7623 | 1 | — | 0120-giac-3.js |
| keptValue | 7631 | 8 | — | 0120-giac-3.js |
| applyUnc | 7641 | 1 | — | 0120-giac-3.js |
| settlePM | 7646 | 1 | — | 0120-giac-3.js |
| settleUnc | 7651 | 22 | — | 0120-giac-3.js |
| pmRight | 7690 | 1 | — | 0120-giac-3.js |
| lossKind | 7691 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7706 | 1 | — | 0120-giac-3.js |
| lossFound | 7710 | 18 | — | 0120-giac-3.js |
| settleLoss | 7730 | 35 | — | 0120-giac-3.js |
| lossPreview | 7767 | 6 | — | 0120-giac-3.js |
| decParts | 7775 | 1 | — | 0120-giac-3.js |
| sigDigits | 7777 | 1 | — | 0120-giac-3.js |
| roundSig | 7779 | 1 | — | 0120-giac-3.js |
| decAgree | 7781 | 1 | — | 0120-giac-3.js |
| curPrecision | 7783 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7787 | 1 | — | 0120-giac-3.js |
| ansBack | 7803 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7821 | 1 | — | 0120-giac-3.js |
| bigGet | 7827 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7830 | 1 | — | 0120-giac-3.js |
| bigTried | 7831 | 1 | — | 0120-giac-3.js |
| hpGet | 7832 | 1 | — | 0120-giac-3.js |
| selUnc | 7836 | 5 | — | 0120-giac-3.js |
| lineUsable | 7842 | 1 | — | 0120-giac-3.js |
| refApprox | 7844 | 6 | — | 0120-giac-3.js |
| refineRefs | 7854 | 36 | — | 0120-giac-3.js |
| askExact | 7896 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7904 | 10 | — | 0120-giac-3.js |
| knowSure | 7916 | 26 | — | 0120-giac-3.js |
| sureRefs | 7943 | 1 | — | 0120-giac-3.js |
| lineAgain | 7949 | 1 | — | 0120-giac-3.js |
| ungrouped | 7950 | 1 | — | 0120-giac-3.js |
| bigExact | 7951 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7992 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8004 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8010 | 4 | — | 0120-giac-3.js |
| insertResult | 8015 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8053 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8062 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8064 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8070 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8071 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8079 | 1 | — | 0120-giac-3.js |
| renderHistory | 8087 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8126 | 4 | — | 0120-giac-3.js |
| drawOlder | 8130 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8145 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8149 | 12 | — | 0120-giac-3.js |
| historyItem | 8162 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8225 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8251 | 16 | — | 0120-giac-3.js |
| oneItems | 8273 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8274 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8275 | 11 | — | 0120-giac-3.js |
| oneLines | 8286 | 14 | — | 0120-giac-3.js |
| edgeFade | 8302 | 6 | — | 0120-giac-3.js |
| fadeSel | 8312 | 1 | — | 0120-giac-3.js |
| fadesIn | 8313 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8326 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8335 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8365 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8416 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8417 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8425 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8460 | 1 | — | 0120-giac-3.js |
| historyMenu | 8461 | 93 | — | 0120-giac-3.js |
| functionOfX | 8557 | 8 | — | 0120-giac-3.js |
| outerParens | 8566 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8585 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8644 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8654 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8664 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8677 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8681 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8693 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8695 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8708 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8711 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8731 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8737 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8738 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8745 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8775 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8776 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8780 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8798 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8916 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8963 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9149 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9211 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9243 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9264 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10378 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10392 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10395 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10401 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10402 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10419 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10423 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10424 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10436 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10446 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10508 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10548 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10677 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10719 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10726 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10727 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10739 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10740 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10741 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10742 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10748 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10774 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10782 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10848 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10890 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10899 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10908 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10917 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10927 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10941 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10957 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10962 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10974 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10975 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10977 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10980 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10986 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10999 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11000 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11002 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11009 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11027 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11038 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11043 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11057 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11073 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11087 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11088 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11137 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11139 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11182 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11200 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11208 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11229 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11230 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11243 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11259 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11293 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11307 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11314 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11315 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11327 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11332 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11492 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11502 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11520 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11529 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11550 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11556 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11577 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11583 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11593 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11608 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11640 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11645 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11684 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11714 | 4 | — | 0150-a-line-of-the.js |
| layers | 11718 | 17 | — | 0150-a-line-of-the.js |
| panel | 11737 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11782 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11855 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11863 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11884 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11889 | 14 | — | 0160-examples.js |
| runStarter | 11903 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11913 | 1 | — | 0160-examples.js |
| useExample | 12055 | 5 | — | 0160-examples.js |
| openExamples | 12060 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12094 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12134 | 7 | — | 0170-catalogs.js |
| catName | 12178 | 1 | — | 0170-catalogs.js |
| openCatalog | 12297 | 73 | — | 0170-catalogs.js |
| localName | 12375 | 6 | — | 0170-catalogs.js |
| catalogRow | 12381 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12422 | 11 | — | 0170-catalogs.js |
| useItem | 12433 | 5 | — | 0170-catalogs.js |
| unitText | 12475 | 5 | — | 0170-catalogs.js |
| loadSugData | 12480 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12487 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12515 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12531 | 15 | — | 0170-catalogs.js |
| unitsIn | 12548 | 14 | — | 0170-catalogs.js |
| unitNote | 12562 | 1 | — | 0170-catalogs.js |
| conversionChips | 12597 | 13 | — | 0170-catalogs.js |
| nameChips | 12612 | 40 | — | 0170-catalogs.js |
| unitCategory | 12653 | 4 | — | 0170-catalogs.js |
| showSuggest | 12657 | 11 | — | 0170-catalogs.js |
| applySuggest | 12669 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12690 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12732 | 62 | — | 0170-catalogs.js |
| argContext | 12800 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12818 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12854 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12882 | 1 | — | 0180-plot.js |
| topParts | 12884 | 12 | — | 0180-plot.js |
| topEquals | 12897 | 9 | — | 0180-plot.js |
| polarText | 12907 | 1 | — | 0180-plot.js |
| lineItems | 12909 | 28 | — | 0180-plot.js |
| equal2dKey | 12941 | 1 | — | 0180-plot.js |
| equal2dFor | 12942 | 9 | — | 0180-plot.js |
| plotItems | 12951 | 7 | — | 0180-plot.js |
| itemDefines | 12961 | 1 | — | 0180-plot.js |
| boxKind | 12976 | 1 | — | 0180-plot.js |
| tRange | 12978 | 1 | — | 0180-plot.js |
| sampleCurve | 12980 | 27 | — | 0180-plot.js |
| marchCells | 13009 | 48 | — | 0180-plot.js |
| gridAxis | 13057 | 1 | — | 0180-plot.js |
| computeImplicit | 13059 | 50 | — | 0180-plot.js |
| implicitWindow | 13110 | 8 | — | 0180-plot.js |
| shownExpr | 13121 | 1 | — | 0180-plot.js |
| setItems | 13122 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13162 | 1 | — | 0190-sliders.js |
| sliderLetters | 13164 | 10 | — | 0190-sliders.js |
| withSliders | 13175 | 4 | — | 0190-sliders.js |
| sliderOf | 13182 | 9 | — | 0190-sliders.js |
| sliderSet | 13191 | 5 | — | 0190-sliders.js |
| sliderValues | 13196 | 5 | — | 0190-sliders.js |
| sliderShown | 13201 | 1 | — | 0190-sliders.js |
| sliderBox | 13204 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13332 | 22 | — | 0190-sliders.js |
| sliderGif | 13356 | 39 | — | 0190-sliders.js |
| frameWithBand | 13396 | 12 | — | 0190-sliders.js |
| closedCurve | 13410 | 6 | — | 0190-sliders.js |
| selfCrossings | 13422 | 35 | — | 0190-sliders.js |
| crossesItself | 13457 | 38 | — | 0190-sliders.js |
| overlapShare | 13498 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13534 | 1 | — | 0190-sliders.js |
| curveValue | 13535 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13551 | 23 | — | 0190-sliders.js |
| computeCurves | 13574 | 12 | — | 0190-sliders.js |
| curvesBox | 13587 | 8 | — | 0190-sliders.js |
| drawCurves | 13595 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13615 | 10 | — | 0190-sliders.js |
| openPlot | 13625 | 207 | — | 0190-sliders.js |
| openPlotWith | 13840 | 30 | — | 0190-sliders.js |
| askEngine | 13875 | 4 | — | 0190-sliders.js |
| askNumber | 13884 | 4 | — | 0190-sliders.js |
| askText | 13890 | 1 | — | 0190-sliders.js |
| withoutC | 13894 | 8 | — | 0190-sliders.js |
| applyPending | 13903 | 45 | — | 0190-sliders.js |
| compute | 13948 | 98 | — | 0190-sliders.js |
| autoView | 14046 | 50 | — | 0190-sliders.js |
| ctlRoom | 14097 | 4 | — | 0190-sliders.js |
| withoutRoom | 14102 | 5 | — | 0190-sliders.js |
| gifRoom | 14108 | 5 | — | 0190-sliders.js |
| niceStep | 14113 | 6 | — | 0190-sliders.js |
| fmt | 14120 | 7 | — | 0190-sliders.js |
| gridValues | 14129 | 8 | — | 0190-sliders.js |
| viewOk | 14138 | 4 | — | 0190-sliders.js |
| draw | 14142 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14253 | 27 | — | 0190-sliders.js |
| shortValue | 14282 | 10 | — | 0190-sliders.js |
| zoom | 14292 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14323 | 134 | — | 0190-sliders.js |
| showPoint | 14457 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14483 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14531 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14532 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14537 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14553 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14557 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14558 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14573 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14602 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14612 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14633 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14685 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14690 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14696 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14707 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14718 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14728 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14754 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14770 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14791 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14798 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14805 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14824 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14842 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14844 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14857 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14884 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14886 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14891 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14904 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14912 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14914 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14934 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14957 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14963 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14970 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14989 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15020 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15032 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15045 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15047 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15052 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15058 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15059 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15061 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15062 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15069 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15080 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15108 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15176 | 62 | — | 0230-area.js |
| syncAreaBox | 15239 | 8 | — | 0230-area.js |
| setAreaOpen | 15249 | 11 | — | 0230-area.js |
| revToggled | 15262 | 11 | — | 0230-area.js |
| revFailed | 15281 | 6 | — | 0230-area.js |
| revLit | 15287 | 1 | — | 0230-area.js |
| revTo3d | 15288 | 25 | — | 0230-area.js |
| revHint | 15315 | 13 | — | 0230-area.js |
| revReady | 15330 | 7 | — | 0230-area.js |
| buildShapes | 15341 | 27 | — | 0230-area.js |
| buildShapes2d | 15368 | 1 | — | 0230-area.js |
| drawShape2d | 15371 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15383 | 23 | — | 0230-area.js |
| areaG | 15406 | 1 | — | 0230-area.js |
| areaTyped | 15410 | 1 | — | 0230-area.js |
| areaPairChanged | 15411 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15483 | 16 | — | 0230-area.js |
| findCrossings | 15503 | 35 | — | 0230-area.js |
| crossingsOver | 15541 | 12 | — | 0230-area.js |
| niceNumber | 15555 | 14 | — | 0230-area.js |
| short | 15569 | 1 | — | 0230-area.js |
| splitRoots | 15571 | 8 | — | 0230-area.js |
| computeArea | 15582 | 11 | — | 0230-area.js |
| areaNotDrawn | 15594 | 10 | — | 0230-area.js |
| areaKey | 15605 | 4 | — | 0230-area.js |
| showAreaMode | 15609 | 7 | — | 0230-area.js |
| setAreaMode | 15616 | 11 | — | 0230-area.js |
| revealArea | 15628 | 9 | — | 0230-area.js |
| computeAreaOnly | 15638 | 75 | — | 0230-area.js |
| seriesY | 15715 | 11 | — | 0230-area.js |
| drawArea | 15726 | 88 | — | 0230-area.js |
| fmtK | 15815 | 5 | — | 0230-area.js |
| revState | 15821 | 4 | — | 0230-area.js |
| revUndoable | 15825 | 12 | — | 0230-area.js |
| revRestore | 15837 | 7 | — | 0230-area.js |
| revOpen | 15845 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15864 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15865 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15867 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15872 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15884 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15887 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15902 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15936 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15943 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15951 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15972 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15982 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15986 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16041 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16043 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16181 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16208 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16291 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16437 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16469 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16482 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16498 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16499 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16501 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16513 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16526 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16533 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16537 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16548 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16754 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16771 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16936 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16954 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16957 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16981 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17001 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17008 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17033 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17046 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17112 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17225 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17260 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17273 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17303 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17325 | 1 | — | 0260-volume.js |
| shapeTo3d | 17327 | 7 | — | 0260-volume.js |
| buildVolume3d | 17334 | 143 | — | 0260-volume.js |
| volumeAuto | 17479 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17491 | 6 | — | 0260-volume.js |
| drawSphere | 17499 | 26 | — | 0260-volume.js |
| clearVolume | 17526 | 8 | — | 0260-volume.js |
| setVolumeShade | 17536 | 15 | — | 0260-volume.js |
| solidNow | 17559 | 7 | — | 0260-volume.js |
| showSolidValues | 17566 | 17 | — | 0260-volume.js |
| solidRefresh | 17584 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17589 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17596 | 30 | — | 0260-volume.js |
| volumeSetup | 17627 | 10 | — | 0260-volume.js |
| realRegion | 17647 | 10 | — | 0260-volume.js |
| findRealRegion | 17657 | 58 | — | 0260-volume.js |
| signChanges | 17716 | 9 | — | 0260-volume.js |
| polar | 17725 | 1 | — | 0260-volume.js |
| regionExpr | 17728 | 6 | — | 0260-volume.js |
| regionNumeric | 17736 | 10 | — | 0260-volume.js |
| regionDigits | 17747 | 1 | — | 0260-volume.js |
| regionExact | 17753 | 1 | — | 0260-volume.js |
| regionIntegral | 17756 | 9 | — | 0260-volume.js |
| aboutValue | 17766 | 1 | — | 0260-volume.js |
| computeVolume | 17769 | 32 | — | 0260-volume.js |
| encOffer | 17804 | 9 | — | 0260-volume.js |
| computeSurface | 17815 | 64 | — | 0260-volume.js |
| encD | 17902 | 1 | — | 0260-volume.js |
| encGrid | 17904 | 5 | — | 0260-volume.js |
| encParts | 17910 | 22 | — | 0260-volume.js |
| encEdge | 17934 | 14 | — | 0260-volume.js |
| nearSimples | 17949 | 12 | — | 0260-volume.js |
| nearSimple | 17961 | 1 | — | 0260-volume.js |
| shiftSq | 17963 | 1 | — | 0260-volume.js |
| encValues | 17965 | 1 | — | 0260-volume.js |
| encRound | 17967 | 39 | — | 0260-volume.js |
| encRect | 18008 | 33 | — | 0260-volume.js |
| encSum | 18043 | 28 | — | 0260-volume.js |
| encNumeric | 18073 | 6 | — | 0260-volume.js |
| encText | 18080 | 12 | — | 0260-volume.js |
| encExpr | 18094 | 13 | — | 0260-volume.js |
| encIntegral | 18109 | 20 | — | 0260-volume.js |
| encRegion | 18132 | 34 | — | 0260-volume.js |
| computeEnclosed | 18167 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18257 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18258 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18271 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18283 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18304 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18306 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18406 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18479 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18496 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18496 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18498 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18505 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18520 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18528 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18534 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18568 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18578 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18590 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18674 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18680 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18689 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18761 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18763 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18772 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18797 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18828 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18894 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18914 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18927 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18938 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18939 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18945 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18995 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18996 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19002 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19026 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19035 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19066 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19073 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19076 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19083 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19101 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19105 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19129 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19136 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19141 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19142 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19326 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19339 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19389 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19397 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19413 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19447 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19465 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19466 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19473 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19479 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19491 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19496 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19511 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19530 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19551 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19601 | 10 | — | 0290-3d-plot-1.js |
| labText | 19612 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19615 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19616 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19627 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19642 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19647 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19666 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19681 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19710 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19712 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19714 | 1 | — | 0290-3d-plot-1.js |
| digits | 19716 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19726 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19730 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19737 | 29 | — | 0290-3d-plot-1.js |
| digText | 19767 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19776 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19778 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19780 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19784 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19796 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19876 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19885 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19901 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19908 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20081 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20108 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20137 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20158 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20170 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20183 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20196 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20254 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20257 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20286 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20364 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20395 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20436 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20481 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20488 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20494 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20503 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20508 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20514 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20515 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20516 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20520 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20521 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20522 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20530 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20582 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20606 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20663 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20693 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20724 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20748 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20755 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20810 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20817 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21028 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21047 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21090 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21093 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21094 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21096 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21100 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21106 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21221 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21270 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21290 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21425 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21438 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21495 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21616 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21781 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21824 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22024 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22045 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22047 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22058 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22077 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22108 | 1 | — | 0310-3d-plot-3.js |
| pp | 22110 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22113 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22120 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22130 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22137 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22175 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22215 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22223 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22230 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22260 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22262 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22269 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22286 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22300 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22375 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22490 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22560 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22589 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22642 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22667 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22726 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22738 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22990 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22994 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23777 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23790 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23811 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23842 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24062 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24063 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24065 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24074 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24075 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24077 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24080 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24081 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24087 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24098 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24099 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24112 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24145 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24159 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24179 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24202 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24226 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24247 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24262 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24282 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24308 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24318 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24342 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24355 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24381 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24918 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24924 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24926 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24945 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25003 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25007 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25013 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25021 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25033 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25239 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25242 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25245 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25246 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25247 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25273 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25280 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25292 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25301 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25321 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25344 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25350 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25354 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25373 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25411 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25455 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25489 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25491 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25492 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25498 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25500 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25512 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25525 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25537 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25548 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25567 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25580 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25602 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25609 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25621 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25626 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25671 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25699 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25714 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25751 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25819 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26039 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26064 | 14 | — | 0380-user-definitions.js |
| noteNames | 26079 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26098 | 8 | — | 0380-user-definitions.js |
| noArgument | 26107 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26108 | 27 | — | 0380-user-definitions.js |
| renameDef | 26139 | 9 | — | 0380-user-definitions.js |
| defsNow | 26149 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26155 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26171 | 1 | — | 0380-user-definitions.js |
| openDefs | 26172 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26318 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26326 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26345 | 9 | — | 0390-exchange-rates.js |
| openRates | 26354 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26388 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26398 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26399 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26408 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26419 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26429 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26473 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26494 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26506 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26519 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26532 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26533 | 28 | — | 0400-history-search-selection.js |
| selKey | 26566 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26567 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26591 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26616 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26624 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26653 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26661 | 12 | — | 0400-history-search-selection.js |
| selMore | 26673 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26746 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26751 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26763 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26764 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26780 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26789 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26814 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26839 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26853 | 7 | — | 0410-memory-keys.js |
| showMemory | 26860 | 10 | — | 0410-memory-keys.js |
| memOp | 26876 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26893 | 3 | — | 0410-memory-keys.js |
| memAdd | 26896 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26955 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26960 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26977 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26987 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26993 | 5 | — | 0420-what-is-new.js |
| closeNews | 27000 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27001 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27052 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27075 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27076 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27079 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27090 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27092 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27121 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27131 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27136 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27145 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27195 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27197 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27213 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27222 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27231 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27249 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27271 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27289 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27298 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27315 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27318 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27324 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27333 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27343 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27354 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27378 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27399 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27400 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27414 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27420 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27426 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27441 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27545 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27552 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27580 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27586 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27595 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27602 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27609 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27611 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27617 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27622 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27627 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27628 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27629 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27638 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27643 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27654 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27661 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27685 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27688 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27705 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27736 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27743 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27746 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27749 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27753 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27764 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27783 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28002 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28020 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28022 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28030 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28033 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28042 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28049 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28056 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28084 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28085 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28089 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28101 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28115 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28177 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28210 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28298 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28311 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28344 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28408 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28410 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28448 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28455 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28457 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28458 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28460 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28460 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28462 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28464 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28467 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28473 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28474 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28475 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28477 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28479 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28492 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28496 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28497 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28501 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28560 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28570 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28580 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28678 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28752 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28801 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28875 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28915 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28921 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28979 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28986 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28988 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29008 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29009 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29010 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29012 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29015 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29016 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29062 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29077 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29081 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29087 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29093 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29139 | 1 | — | 0450-conversion.js |
| fuelFrom | 29140 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29143 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29162 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29164 | 5 | — | 0460-statistics-1.js |
| statNum | 29170 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29185 | 5 | — | 0460-statistics-1.js |
| statVal | 29194 | 4 | — | 0460-statistics-1.js |
| statPlain | 29206 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29217 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29229 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29241 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29254 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29261 | 4 | — | 0460-statistics-1.js |
| statMedian | 29271 | 1 | — | 0460-statistics-1.js |
| statSum | 29275 | 5 | — | 0460-statistics-1.js |
| statOne | 29281 | 17 | — | 0460-statistics-1.js |
| allSame | 29301 | 1 | — | 0460-statistics-1.js |
| statLine | 29304 | 17 | — | 0460-statistics-1.js |
| statR2 | 29323 | 10 | — | 0460-statistics-1.js |
| statModels | 29334 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29451 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29464 | 21 | — | 0460-statistics-1.js |
| slipKey | 29513 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29515 | 155 | — | 0460-statistics-1.js |
| importDecode | 29685 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29702 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29723 | 7 | — | 0460-statistics-1.js |
| importParse | 29731 | 33 | — | 0460-statistics-1.js |
| importFailText | 29764 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29775 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29790 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29865 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29889 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29895 | 2 | — | 0460-statistics-1.js |
| noteWord | 29899 | 1 | — | 0460-statistics-1.js |
| noteUses | 29901 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29915 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30589 | 9 | — | 0460-statistics-1.js |
| DISTS | 30599 | 7 | — | 0460-statistics-1.js |
| distCheck | 30608 | 7 | — | 0460-statistics-1.js |
| distPdf | 30616 | 14 | — | 0460-statistics-1.js |
| distMoments | 30651 | 7 | — | 0470-statistics-2.js |
| distRange | 30658 | 8 | — | 0470-statistics-2.js |
| distExpr | 30672 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30689 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30732 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30760 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30776 | 8 | — | 0470-statistics-2.js |
| tickNum | 30784 | 1 | — | 0470-statistics-2.js |
| binStep | 30788 | 10 | — | 0470-statistics-2.js |
| statPoly | 30799 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30820 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30822 | 1 | — | 0470-statistics-2.js |
| statsNow | 30828 | 1 | — | 0470-statistics-2.js |
| statsWith | 30835 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30847 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30870 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30884 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31622 | 5 | — | 0470-statistics-2.js |
| convertPane | 31629 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31636 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32048 | 1 | — | 0480-tools-1.js |
| toolMatches | 32049 | 6 | — | 0480-tools-1.js |
| toolTexts | 32060 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32073 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32082 | 4 | — | 0480-tools-1.js |
| toolMoment | 32091 | 1 | — | 0480-tools-1.js |
| toolCopy | 32092 | 1 | — | 0480-tools-1.js |
| toolKeep | 32093 | 1 | — | 0480-tools-1.js |
| toolMemo | 32095 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32096 | 1 | — | 0480-tools-1.js |
| itApi | 32097 | 8 | — | 0480-tools-1.js |
| loadCAD | 32106 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32112 | 4 | — | 0480-tools-1.js |
| cadApi | 32116 | 12 | — | 0480-tools-1.js |
| openCAD | 32128 | 4 | — | 0480-tools-1.js |
| pickCad | 32134 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32159 | 8 | — | 0480-tools-1.js |
| cadArrived | 32167 | 26 | — | 0480-tools-1.js |
| loadAR | 32194 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32197 | 4 | — | 0480-tools-1.js |
| arApi | 32203 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32210 | 3 | — | 0480-tools-1.js |
| loadTech | 32216 | 4 | — | 0480-tools-1.js |
| jsonOf | 32220 | 1 | — | 0480-tools-1.js |
| techApi | 32221 | 23 | — | 0480-tools-1.js |
| openTech | 32244 | 3 | — | 0480-tools-1.js |
| addToolLine | 32249 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32263 | 1 | — | 0480-tools-1.js |
| itKindOf | 32268 | 15 | — | 0480-tools-1.js |
| itWork | 32283 | 4 | — | 0480-tools-1.js |
| itPreview | 32288 | 8 | — | 0480-tools-1.js |
| itCommit | 32297 | 8 | — | 0480-tools-1.js |
| updateItBand | 32308 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32324 | 3 | — | 0480-tools-1.js |
| useTool | 32327 | 11 | — | 0480-tools-1.js |
| toolRow | 32338 | 5 | — | 0480-tools-1.js |
| openTools | 32343 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32409 | 2 | — | 0480-tools-1.js |
| PV | 32412 | 23 | — | 0480-tools-1.js |
| PHYS | 32437 | 144 | — | 0480-tools-1.js |
| sigDigits | 32582 | 8 | — | 0480-tools-1.js |
| sigRound | 32592 | 13 | — | 0480-tools-1.js |
| unitShow | 32606 | 1 | — | 0480-tools-1.js |
| supNum | 32607 | 1 | — | 0480-tools-1.js |
| unitDim | 32610 | 8 | — | 0480-tools-1.js |
| ownPut | 32620 | 7 | — | 0480-tools-1.js |
| closedExpr | 32630 | 1 | — | 0480-tools-1.js |
| physValue | 32631 | 15 | — | 0480-tools-1.js |
| physParse | 32647 | 6 | — | 0480-tools-1.js |
| physSolve | 32654 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32695 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32892 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32893 | 1 | — | 0480-tools-1.js |
| prRng | 32896 | 5 | — | 0480-tools-1.js |
| prGcd | 32901 | 1 | — | 0480-tools-1.js |
| prQ | 32902 | 1 | — | 0480-tools-1.js |
| prQtext | 32903 | 1 | — | 0480-tools-1.js |
| prPoly | 32906 | 9 | — | 0480-tools-1.js |
| prMake | 32916 | 75 | — | 0480-tools-1.js |
| prSteps | 32992 | 1 | — | 0480-tools-1.js |
| prAsk | 32993 | 6 | — | 0480-tools-1.js |
| prAnswer | 33000 | 8 | — | 0480-tools-1.js |
| prParts | 33009 | 7 | — | 0480-tools-1.js |
| prJudge | 33017 | 23 | — | 0480-tools-1.js |
| prHint | 33041 | 11 | — | 0480-tools-1.js |
| prRedo | 33052 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33053 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33054 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33058 | 2 | — | 0480-tools-1.js |
| prIsIT | 33060 | 1 | — | 0480-tools-1.js |
| prSub | 33061 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33062 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33063 | 76 | — | 0480-tools-1.js |
| prAskIT | 33139 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33165 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33177 | 18 | — | 0480-tools-1.js |
| prHintIT | 33196 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33224 | 32 | — | 0480-tools-1.js |
| itGoName | 33372 | 6 | — | 0490-tools-2.js |
| itGo | 33378 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33383 | 23 | — | 0490-tools-2.js |
| openITIndex | 33406 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33420 | 13 | — | 0490-tools-2.js |
| prPrint | 33433 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33443 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33553 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33637 | 1 | — | 0490-tools-2.js |
| cardOf | 33646 | 1 | — | 0490-tools-2.js |
| levelName | 33647 | 1 | — | 0490-tools-2.js |
| openLearn | 33648 | 30 | — | 0490-tools-2.js |
| cardGraph | 33679 | 34 | — | 0490-tools-2.js |
| cardExample | 33717 | 18 | — | 0490-tools-2.js |
| cardSection | 33735 | 1 | — | 0490-tools-2.js |
| symLearned | 33752 | 1 | — | 0490-tools-2.js |
| symDictInto | 33753 | 26 | — | 0490-tools-2.js |
| symExample | 33783 | 7 | — | 0490-tools-2.js |
| symSlider | 33791 | 25 | — | 0490-tools-2.js |
| openSymCard | 33817 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33844 | 33 | — | 0490-tools-2.js |
| openCard | 33878 | 34 | — | 0490-tools-2.js |
| autoArgs | 33913 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33923 | 27 | — | 0490-tools-2.js |
| keyWhere | 33954 | 8 | — | 0490-tools-2.js |
| howShown | 33962 | 1 | — | 0490-tools-2.js |
| howGo | 33963 | 1 | — | 0490-tools-2.js |
| howRow | 33964 | 9 | — | 0490-tools-2.js |
| cardForLine | 33974 | 24 | — | 0490-tools-2.js |
| cardKeys | 33999 | 1 | — | 0490-tools-2.js |
| cardHow | 34004 | 7 | — | 0490-tools-2.js |
| lsE | 34012 | 1 | — | 0490-tools-2.js |
| lsS | 34013 | 1 | — | 0490-tools-2.js |
| ownText | 34015 | 1 | — | 0490-tools-2.js |
| lessonFill | 34026 | 10 | — | 0490-tools-2.js |
| prHow | 34038 | 1 | — | 0490-tools-2.js |
| unitSheet | 34041 | 10 | — | 0490-tools-2.js |
| newestLine | 34054 | 1 | — | 0490-tools-2.js |
| openToolId | 34055 | 1 | — | 0490-tools-2.js |
| open3dTry | 34056 | 7 | — | 0490-tools-2.js |
| needLine | 34063 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34064 | 36 | — | 0490-tools-2.js |
| openAppCard | 34100 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34119 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34124 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34132 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34144 | 8 | — | 0500-lists.js |
| openLists | 34152 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34162 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34229 | 2 | — | 0510-result-actions.js |
| copyActs | 34231 | 1 | — | 0510-result-actions.js |
| valueSheet | 34232 | 6 | — | 0510-result-actions.js |
| resultSheet | 34246 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34259 | 7 | — | 0510-result-actions.js |
| keepResult | 34273 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34447 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34655 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34695 | 1 | — | 0520-settings.js |
| updateChips | 34696 | 14 | — | 0520-settings.js |
| fitBar | 34716 | 8 | — | 0520-settings.js |
| fitEntry | 34738 | 12 | — | 0520-settings.js |
| fieldInSight | 34751 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34761 | 10 | — | 0520-settings.js |
| precisionSheet | 34772 | 14 | — | 0520-settings.js |
| cycle | 34786 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34812 | 5 | — | 0530-about.js |
| shareApp | 34818 | 6 | — | 0530-about.js |
| sendFeedback | 34826 | 9 | — | 0530-about.js |
| openAbout | 34835 | 51 | — | 0530-about.js |
| loadLicenses | 34887 | 10 | — | 0530-about.js |
| openLicenses | 34897 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34927 | 1 | — | 0540-pro.js |
| proPrompt | 34933 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34970 | 5 | — | 0540-pro.js |
| openTerms | 34978 | 1 | — | 0540-pro.js |
| cautionLine | 34984 | 4 | — | 0540-pro.js |
| joinSentences | 34989 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34994 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35006 | 1 | — | 0540-pro.js |
| PRO_LINE | 35008 | 24 | — | 0540-pro.js |
| PRO_INFO | 35033 | 32 | — | 0540-pro.js |
| proFeatures | 35069 | 7 | — | 0540-pro.js |
| proIco | 35099 | 6 | — | 0540-pro.js |
| freeFeatures | 35106 | 6 | — | 0540-pro.js |
| openPro | 35112 | 7 | — | 0540-pro.js |
| proStrip | 35123 | 18 | — | 0540-pro.js |
| fillPro | 35141 | 78 | — | 0540-pro.js |
| buyPro | 35219 | 4 | — | 0540-pro.js |
| restorePro | 35223 | 5 | — | 0540-pro.js |
| proChanged | 35229 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35245 | 30 | — | 0550-export.js |
| plainNumber | 35280 | 4 | — | 0550-export.js |
| clearHistImport | 35292 | 4 | histImport | 0550-export.js |
| importHistory | 35296 | 6 | histImport | 0550-export.js |
| csvContext | 35317 | 6 | — | 0550-export.js |
| readContext | 35323 | 13 | — | 0550-export.js |
| mapSnapshot | 35336 | 1 | — | 0550-export.js |
| fitFormOk | 35341 | 1 | — | 0550-export.js |
| histArith | 35342 | 1 | — | 0550-export.js |
| histValueOk | 35343 | 1 | — | 0550-export.js |
| saysExact | 35346 | 1 | — | 0550-export.js |
| keptValueOk | 35347 | 1 | — | 0550-export.js |
| histDec | 35355 | 1 | — | 0550-export.js |
| histKindCell | 35363 | 1 | — | 0550-export.js |
| histValueCell | 35370 | 1 | — | 0550-export.js |
| histSolFits | 35373 | 9 | — | 0550-export.js |
| histValueFits | 35385 | 21 | — | 0550-export.js |
| histToolFromFile | 35410 | 15 | — | 0550-export.js |
| exprForm | 35429 | 1 | — | 0550-export.js |
| histKeyExpr | 35430 | 1 | — | 0550-export.js |
| histFromComma | 35432 | 7 | — | 0550-export.js |
| histFromFile | 35443 | 6 | — | 0550-export.js |
| histExprFromFile | 35452 | 4 | — | 0550-export.js |
| histMinute | 35458 | 1 | — | 0550-export.js |
| histFileSame | 35471 | 23 | — | 0550-export.js |
| histAnswerKey | 35497 | 6 | — | 0550-export.js |
| histSameLine | 35506 | 2 | — | 0550-export.js |
| renumberRead | 35512 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35527 | 6 | — | 0550-export.js |
| parseHistoryFile | 35534 | 92 | — | 0550-export.js |
| histCsvKey | 35651 | 1 | — | 0550-export.js |
| readHistoryFile | 35660 | 85 | histPinned | 0550-export.js |
| historyFileText | 35749 | 1 | — | 0550-export.js |
| exportHistory | 35752 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35783 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35788 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35796 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35806 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35812 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35821 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35839 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35869 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35892 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35899 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35934 | 7 | — | 0570-back-pause.js |
| resetKeys | 35945 | 5 | — | 0570-back-pause.js |
| resetSheet | 35950 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35975 | 12 | — | 0570-back-pause.js |
| undoReady | 35989 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35993 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35995 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35998 | 7 | — | 0570-back-pause.js |
| resetAll | 36005 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36035 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36044 | 23 | — | 0570-back-pause.js |
| defsOf | 36067 | 1 | — | 0570-back-pause.js |
| namesGone | 36069 | 10 | — | 0570-back-pause.js |
| putBackLater | 36082 | 7 | — | 0570-back-pause.js |
| lostSheet | 36091 | 10 | — | 0570-back-pause.js |
| resetUndo | 36101 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36162 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36171 | 4 | — | 0570-back-pause.js |
| plainObj | 36175 | 1 | — | 0570-back-pause.js |
| keptInner | 36177 | 1 | — | 0570-back-pause.js |
| nameOk | 36179 | 1 | — | 0570-back-pause.js |
| textOk | 36180 | 1 | — | 0570-back-pause.js |
| defVarOk | 36181 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36182 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36185 | 2 | — | 0570-back-pause.js |
| backupValue | 36188 | 57 | — | 0570-back-pause.js |
| backupCheck | 36248 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36297 | 4 | — | 0570-back-pause.js |
| utf8Size | 36322 | 10 | — | 0570-back-pause.js |
| megabytes | 36332 | 1 | — | 0570-back-pause.js |
| groupedInt | 36333 | 1 | — | 0570-back-pause.js |
| backupOver | 36335 | 35 | — | 0570-back-pause.js |
| backupData | 36371 | 24 | — | 0570-back-pause.js |
| backupExport | 36395 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36432 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36446 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36464 | 13 | — | 0570-back-pause.js |
| backupArrived | 36478 | 7 | — | 0570-back-pause.js |
| backupSheet | 36486 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36516 | 1 | — | 0570-back-pause.js |
| defineEach | 36518 | 13 | — | 0570-back-pause.js |
| backupApply | 36531 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36582 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36583 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36616 | 3 | — | 0580-boot.js |
| activeSkin | 36619 | 1 | — | 0580-boot.js |
| skinFace | 36621 | 6 | — | 0580-boot.js |
| openSettingAt | 36628 | 8 | — | 0580-boot.js |
| openThemes | 36637 | 5 | — | 0580-boot.js |
| closeSkinTip | 36647 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36648 | 21 | skinTip | 0580-boot.js |
| tellBars | 36672 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36682 | 7 | — | 0580-boot.js |
| addKeyHint | 36690 | 4 | — | 0580-boot.js |
| syncKeyHints | 36694 | 6 | — | 0580-boot.js |
| fitKeyHints | 36702 | 13 | — | 0580-boot.js |
| applyTheme | 36716 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36747 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36771 | 20 | — | 0580-boot.js |
| chooseLanguage | 36794 | 5 | — | 0580-boot.js |
| langAutoLabel | 36800 | 5 | — | 0580-boot.js |
| langAutoNote | 36805 | 1 | — | 0580-boot.js |
| setLanguage | 36806 | 25 | — | 0580-boot.js |
| boot | 36855 | 29 | — | 0580-boot.js |
| startupMark | 36889 | 8 | — | 0580-boot.js |
| startEngine | 36897 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
