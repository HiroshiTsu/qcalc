# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,966、ページの関数の一番上の関数 1,647、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 23003 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30895 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29926 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24390 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5176 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22747 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25828 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27794 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 13625 | 214 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 34458 | 208 | settings | 0520-settings.js |
| buildConverter | 31647 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16555 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25042 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21833 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32706 | 189 | tools | 0480-tools-1.js |
| openWhole | 8963 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19149 | 185 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20826 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19917 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16778 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21625 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11332 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29526 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26181 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32448 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16298 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17341 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4651 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16050 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14330 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11500 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2779 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28028 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10693 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2284 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2520 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26353 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8086 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2744 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26481 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29799 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 48 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12449 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36593 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5142 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5142 | 3 | 2 | commit, commitWork |
| skinTip | 36658 | 3 | 2 | closeSkinTip, maybeSkinTip |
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
| histImport | 35300 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3427 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2328 | 6 | 1 | foldKeys |
| dualKeys | 2284 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2239 | 4 | 1 | buildKeypad |
| digitsSeen | 27232 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34813 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2456 | 2 | 1 | progBand |
| previewTimer | 3427 | 2 | 1 | exprChanged |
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
| nfOpts | 2780 | 1 | — | 0080-elements-1.js |
| tgt | 2784 | 1 | — | 0080-elements-1.js |
| boxed | 2784 | 1 | — | 0080-elements-1.js |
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
| action | 2980 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3071 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3189 | 14 | — | 0080-elements-1.js |
| autosize | 3203 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3225 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3232 | 15 | — | 0080-elements-1.js |
| revealX | 3247 | 15 | — | 0080-elements-1.js |
| focusExpr | 3262 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3280 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3320 | 1 | — | 0086-key-modes.js |
| kmParen | 3322 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3328 | 5 | — | 0086-key-modes.js |
| kmPlace | 3335 | 4 | — | 0086-key-modes.js |
| kmBuild | 3339 | 15 | — | 0086-key-modes.js |
| kmSet | 3354 | 4 | — | 0086-key-modes.js |
| kmSync | 3359 | 18 | — | 0086-key-modes.js |
| kmLeave | 3378 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3382 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3400 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3411 | 6 | — | 0090-elements-2.js |
| normalizeField | 3417 | 7 | — | 0090-elements-2.js |
| noteField | 3434 | 9 | — | 0090-elements-2.js |
| stepField | 3443 | 13 | — | 0090-elements-2.js |
| syncTyping | 3458 | 1 | — | 0090-elements-2.js |
| exprChanged | 3459 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3480 | 1 | — | 0090-elements-2.js |
| asRead | 3481 | 1 | — | 0090-elements-2.js |
| treeProblem | 3483 | 17 | — | 0090-elements-2.js |
| isOpen | 3501 | 1 | — | 0090-elements-2.js |
| updateMathView | 3505 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3535 | 8 | — | 0090-elements-2.js |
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
| openPlot | 13625 | 214 | — | 0190-sliders.js |
| openPlotWith | 13847 | 30 | — | 0190-sliders.js |
| askEngine | 13882 | 4 | — | 0190-sliders.js |
| askNumber | 13891 | 4 | — | 0190-sliders.js |
| askText | 13897 | 1 | — | 0190-sliders.js |
| withoutC | 13901 | 8 | — | 0190-sliders.js |
| applyPending | 13910 | 45 | — | 0190-sliders.js |
| compute | 13955 | 98 | — | 0190-sliders.js |
| autoView | 14053 | 50 | — | 0190-sliders.js |
| ctlRoom | 14104 | 4 | — | 0190-sliders.js |
| withoutRoom | 14109 | 5 | — | 0190-sliders.js |
| gifRoom | 14115 | 5 | — | 0190-sliders.js |
| niceStep | 14120 | 6 | — | 0190-sliders.js |
| fmt | 14127 | 7 | — | 0190-sliders.js |
| gridValues | 14136 | 8 | — | 0190-sliders.js |
| viewOk | 14145 | 4 | — | 0190-sliders.js |
| draw | 14149 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14260 | 27 | — | 0190-sliders.js |
| shortValue | 14289 | 10 | — | 0190-sliders.js |
| zoom | 14299 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14330 | 134 | — | 0190-sliders.js |
| showPoint | 14464 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14490 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14538 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14539 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14544 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14560 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14564 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14565 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14580 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14609 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14619 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14640 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14692 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14697 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14699 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14703 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14714 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14725 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14735 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14761 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14777 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14798 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14805 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14812 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14831 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14849 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14851 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14864 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14891 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14893 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14898 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14911 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14919 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14921 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14941 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14964 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14970 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14977 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14996 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15027 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15039 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15052 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15054 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15059 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15065 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15066 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15068 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15069 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15076 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15087 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15115 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15183 | 62 | — | 0230-area.js |
| syncAreaBox | 15246 | 8 | — | 0230-area.js |
| setAreaOpen | 15256 | 11 | — | 0230-area.js |
| revToggled | 15269 | 11 | — | 0230-area.js |
| revFailed | 15288 | 6 | — | 0230-area.js |
| revLit | 15294 | 1 | — | 0230-area.js |
| revTo3d | 15295 | 25 | — | 0230-area.js |
| revHint | 15322 | 13 | — | 0230-area.js |
| revReady | 15337 | 7 | — | 0230-area.js |
| buildShapes | 15348 | 27 | — | 0230-area.js |
| buildShapes2d | 15375 | 1 | — | 0230-area.js |
| drawShape2d | 15378 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15390 | 23 | — | 0230-area.js |
| areaG | 15413 | 1 | — | 0230-area.js |
| areaTyped | 15417 | 1 | — | 0230-area.js |
| areaPairChanged | 15418 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15490 | 16 | — | 0230-area.js |
| findCrossings | 15510 | 35 | — | 0230-area.js |
| crossingsOver | 15548 | 12 | — | 0230-area.js |
| niceNumber | 15562 | 14 | — | 0230-area.js |
| short | 15576 | 1 | — | 0230-area.js |
| splitRoots | 15578 | 8 | — | 0230-area.js |
| computeArea | 15589 | 11 | — | 0230-area.js |
| areaNotDrawn | 15601 | 10 | — | 0230-area.js |
| areaKey | 15612 | 4 | — | 0230-area.js |
| showAreaMode | 15616 | 7 | — | 0230-area.js |
| setAreaMode | 15623 | 11 | — | 0230-area.js |
| revealArea | 15635 | 9 | — | 0230-area.js |
| computeAreaOnly | 15645 | 75 | — | 0230-area.js |
| seriesY | 15722 | 11 | — | 0230-area.js |
| drawArea | 15733 | 88 | — | 0230-area.js |
| fmtK | 15822 | 5 | — | 0230-area.js |
| revState | 15828 | 4 | — | 0230-area.js |
| revUndoable | 15832 | 12 | — | 0230-area.js |
| revRestore | 15844 | 7 | — | 0230-area.js |
| revOpen | 15852 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15871 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15872 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15874 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15879 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15891 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15894 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15909 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15943 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15950 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15958 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15979 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15989 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15993 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16048 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16050 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16188 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16215 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16298 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16444 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16476 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16489 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16505 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16506 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16508 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16520 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16533 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16540 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16544 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16555 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16761 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16778 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16943 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16961 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16964 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16988 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17008 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17015 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17040 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17053 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17119 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17232 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17267 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17280 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17310 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17332 | 1 | — | 0260-volume.js |
| shapeTo3d | 17334 | 7 | — | 0260-volume.js |
| buildVolume3d | 17341 | 143 | — | 0260-volume.js |
| volumeAuto | 17486 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17498 | 6 | — | 0260-volume.js |
| drawSphere | 17506 | 26 | — | 0260-volume.js |
| clearVolume | 17533 | 8 | — | 0260-volume.js |
| setVolumeShade | 17543 | 15 | — | 0260-volume.js |
| solidNow | 17566 | 7 | — | 0260-volume.js |
| showSolidValues | 17573 | 17 | — | 0260-volume.js |
| solidRefresh | 17591 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17596 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17603 | 30 | — | 0260-volume.js |
| volumeSetup | 17634 | 10 | — | 0260-volume.js |
| realRegion | 17654 | 10 | — | 0260-volume.js |
| findRealRegion | 17664 | 58 | — | 0260-volume.js |
| signChanges | 17723 | 9 | — | 0260-volume.js |
| polar | 17732 | 1 | — | 0260-volume.js |
| regionExpr | 17735 | 6 | — | 0260-volume.js |
| regionNumeric | 17743 | 10 | — | 0260-volume.js |
| regionDigits | 17754 | 1 | — | 0260-volume.js |
| regionExact | 17760 | 1 | — | 0260-volume.js |
| regionIntegral | 17763 | 9 | — | 0260-volume.js |
| aboutValue | 17773 | 1 | — | 0260-volume.js |
| computeVolume | 17776 | 32 | — | 0260-volume.js |
| encOffer | 17811 | 9 | — | 0260-volume.js |
| computeSurface | 17822 | 64 | — | 0260-volume.js |
| encD | 17909 | 1 | — | 0260-volume.js |
| encGrid | 17911 | 5 | — | 0260-volume.js |
| encParts | 17917 | 22 | — | 0260-volume.js |
| encEdge | 17941 | 14 | — | 0260-volume.js |
| nearSimples | 17956 | 12 | — | 0260-volume.js |
| nearSimple | 17968 | 1 | — | 0260-volume.js |
| shiftSq | 17970 | 1 | — | 0260-volume.js |
| encValues | 17972 | 1 | — | 0260-volume.js |
| encRound | 17974 | 39 | — | 0260-volume.js |
| encRect | 18015 | 33 | — | 0260-volume.js |
| encSum | 18050 | 28 | — | 0260-volume.js |
| encNumeric | 18080 | 6 | — | 0260-volume.js |
| encText | 18087 | 12 | — | 0260-volume.js |
| encExpr | 18101 | 13 | — | 0260-volume.js |
| encIntegral | 18116 | 20 | — | 0260-volume.js |
| encRegion | 18139 | 34 | — | 0260-volume.js |
| computeEnclosed | 18174 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18264 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18265 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18278 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18290 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18311 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18313 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18413 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18486 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18503 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18503 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18505 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18512 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18527 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18535 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18541 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18575 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18585 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18597 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18681 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18687 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18696 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18768 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18770 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18779 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18804 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18835 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18901 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18921 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18934 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18945 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18946 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18952 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 19002 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 19003 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19009 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19033 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19042 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19073 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19080 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19083 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19090 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19108 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19112 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19136 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19143 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19148 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19149 | 185 | — | 0290-3d-plot-1.js |
| zRange3d | 19335 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19348 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19398 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19406 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19422 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19456 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19474 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19475 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19482 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19488 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19500 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19505 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19520 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19539 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19560 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19610 | 10 | — | 0290-3d-plot-1.js |
| labText | 19621 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19624 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19625 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19636 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19651 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19656 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19675 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19690 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19719 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19721 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19723 | 1 | — | 0290-3d-plot-1.js |
| digits | 19725 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19735 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19739 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19746 | 29 | — | 0290-3d-plot-1.js |
| digText | 19776 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19785 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19787 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19789 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19793 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19805 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19885 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19894 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19910 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19917 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20090 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20117 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20146 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20167 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20179 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20192 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20205 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20263 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20266 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20295 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20373 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20404 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20445 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20490 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20497 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20503 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20512 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20517 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20523 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20524 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20525 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20529 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20530 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20531 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20539 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20591 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20615 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20672 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20702 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20733 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20757 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20764 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20819 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20826 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21037 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21056 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21099 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21102 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21103 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21105 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21109 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21115 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21230 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21279 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21299 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21434 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21447 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21504 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21625 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21790 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21833 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22033 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22054 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22056 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22067 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22086 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22117 | 1 | — | 0310-3d-plot-3.js |
| pp | 22119 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22122 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22129 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22139 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22146 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22184 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22224 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22232 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22239 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22269 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22271 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22278 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22295 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22309 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22384 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22499 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22569 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22598 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22651 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22676 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22735 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22747 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22999 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 23003 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23786 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23799 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23820 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23851 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24071 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24072 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24074 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24083 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24084 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24086 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24089 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24090 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24096 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24107 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24108 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24121 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24154 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24168 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24188 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24211 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24235 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24256 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24271 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24291 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24317 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24327 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24351 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24364 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24390 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24927 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24933 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24935 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24954 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25012 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25016 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25022 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25030 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25042 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25248 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25251 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25254 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25255 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25256 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25282 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25289 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25301 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25310 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25330 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25353 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25359 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25363 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25382 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25420 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25464 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25498 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25500 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25501 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25507 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25509 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25521 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25534 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25546 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25557 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25576 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25589 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25611 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25618 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25630 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25635 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25680 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25708 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25723 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25760 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25828 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26048 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26073 | 14 | — | 0380-user-definitions.js |
| noteNames | 26088 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26107 | 8 | — | 0380-user-definitions.js |
| noArgument | 26116 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26117 | 27 | — | 0380-user-definitions.js |
| renameDef | 26148 | 9 | — | 0380-user-definitions.js |
| defsNow | 26158 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26164 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26180 | 1 | — | 0380-user-definitions.js |
| openDefs | 26181 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26327 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26335 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26354 | 9 | — | 0390-exchange-rates.js |
| openRates | 26363 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26397 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26407 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26408 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26417 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26428 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26438 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26482 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26503 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26515 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26528 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26541 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26542 | 28 | — | 0400-history-search-selection.js |
| selKey | 26575 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26576 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26600 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26625 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26633 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26662 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26670 | 12 | — | 0400-history-search-selection.js |
| selMore | 26682 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26755 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26760 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26772 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26773 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26789 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26798 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26824 | 20 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26850 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26864 | 7 | — | 0410-memory-keys.js |
| showMemory | 26871 | 10 | — | 0410-memory-keys.js |
| memOp | 26887 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26904 | 3 | — | 0410-memory-keys.js |
| memAdd | 26907 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26966 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26971 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26988 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26998 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 27004 | 5 | — | 0420-what-is-new.js |
| closeNews | 27011 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27012 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27063 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27086 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27087 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27090 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27101 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27103 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27132 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27142 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27147 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27156 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27206 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27208 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27224 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27233 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27242 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27260 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27282 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27300 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27309 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27326 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27329 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27335 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27344 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27354 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27365 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27389 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27410 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27411 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27425 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27431 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27437 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27452 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27556 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27563 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27591 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27597 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27606 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27613 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27620 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27622 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27628 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27633 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27638 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27639 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27640 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27649 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27654 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27665 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27672 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27696 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27699 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27716 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27747 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27754 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27757 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27760 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27764 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27775 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27794 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28013 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28031 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28033 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28041 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28044 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28053 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28060 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28067 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28095 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28096 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28100 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28112 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28126 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28188 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28221 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28309 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28322 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28355 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28419 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28421 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28459 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28466 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28468 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28469 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28471 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28473 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28475 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28478 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28482 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28484 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28485 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28486 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28488 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28490 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28503 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28507 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28508 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28512 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28571 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28581 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28591 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28689 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28763 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28812 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28886 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28926 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28932 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28990 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28997 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28999 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29019 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29020 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29021 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29023 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29026 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29027 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29073 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29088 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29092 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29098 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29104 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29150 | 1 | — | 0450-conversion.js |
| fuelFrom | 29151 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29154 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29173 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29175 | 5 | — | 0460-statistics-1.js |
| statNum | 29181 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29196 | 5 | — | 0460-statistics-1.js |
| statVal | 29205 | 4 | — | 0460-statistics-1.js |
| statPlain | 29217 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29228 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29240 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29252 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29265 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29272 | 4 | — | 0460-statistics-1.js |
| statMedian | 29282 | 1 | — | 0460-statistics-1.js |
| statSum | 29286 | 5 | — | 0460-statistics-1.js |
| statOne | 29292 | 17 | — | 0460-statistics-1.js |
| allSame | 29312 | 1 | — | 0460-statistics-1.js |
| statLine | 29315 | 17 | — | 0460-statistics-1.js |
| statR2 | 29334 | 10 | — | 0460-statistics-1.js |
| statModels | 29345 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29462 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29475 | 21 | — | 0460-statistics-1.js |
| slipKey | 29524 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29526 | 155 | — | 0460-statistics-1.js |
| importDecode | 29696 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29713 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29734 | 7 | — | 0460-statistics-1.js |
| importParse | 29742 | 33 | — | 0460-statistics-1.js |
| importFailText | 29775 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29786 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29801 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29876 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29900 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29906 | 2 | — | 0460-statistics-1.js |
| noteWord | 29910 | 1 | — | 0460-statistics-1.js |
| noteUses | 29912 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29926 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30600 | 9 | — | 0460-statistics-1.js |
| DISTS | 30610 | 7 | — | 0460-statistics-1.js |
| distCheck | 30619 | 7 | — | 0460-statistics-1.js |
| distPdf | 30627 | 14 | — | 0460-statistics-1.js |
| distMoments | 30662 | 7 | — | 0470-statistics-2.js |
| distRange | 30669 | 8 | — | 0470-statistics-2.js |
| distExpr | 30683 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30700 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30743 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30771 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30787 | 8 | — | 0470-statistics-2.js |
| tickNum | 30795 | 1 | — | 0470-statistics-2.js |
| binStep | 30799 | 10 | — | 0470-statistics-2.js |
| statPoly | 30810 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30831 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30833 | 1 | — | 0470-statistics-2.js |
| statsNow | 30839 | 1 | — | 0470-statistics-2.js |
| statsWith | 30846 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30858 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30881 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30895 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31633 | 5 | — | 0470-statistics-2.js |
| convertPane | 31640 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31647 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32059 | 1 | — | 0480-tools-1.js |
| toolMatches | 32060 | 6 | — | 0480-tools-1.js |
| toolTexts | 32071 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32084 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32093 | 4 | — | 0480-tools-1.js |
| toolMoment | 32102 | 1 | — | 0480-tools-1.js |
| toolCopy | 32103 | 1 | — | 0480-tools-1.js |
| toolKeep | 32104 | 1 | — | 0480-tools-1.js |
| toolMemo | 32106 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32107 | 1 | — | 0480-tools-1.js |
| itApi | 32108 | 8 | — | 0480-tools-1.js |
| loadCAD | 32117 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32123 | 4 | — | 0480-tools-1.js |
| cadApi | 32127 | 12 | — | 0480-tools-1.js |
| openCAD | 32139 | 4 | — | 0480-tools-1.js |
| pickCad | 32145 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32170 | 8 | — | 0480-tools-1.js |
| cadArrived | 32178 | 26 | — | 0480-tools-1.js |
| loadAR | 32205 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32208 | 4 | — | 0480-tools-1.js |
| arApi | 32214 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32221 | 3 | — | 0480-tools-1.js |
| loadTech | 32227 | 4 | — | 0480-tools-1.js |
| jsonOf | 32231 | 1 | — | 0480-tools-1.js |
| techApi | 32232 | 23 | — | 0480-tools-1.js |
| openTech | 32255 | 3 | — | 0480-tools-1.js |
| addToolLine | 32260 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32274 | 1 | — | 0480-tools-1.js |
| itKindOf | 32279 | 15 | — | 0480-tools-1.js |
| itWork | 32294 | 4 | — | 0480-tools-1.js |
| itPreview | 32299 | 8 | — | 0480-tools-1.js |
| itCommit | 32308 | 8 | — | 0480-tools-1.js |
| updateItBand | 32319 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32335 | 3 | — | 0480-tools-1.js |
| useTool | 32338 | 11 | — | 0480-tools-1.js |
| toolRow | 32349 | 5 | — | 0480-tools-1.js |
| openTools | 32354 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32420 | 2 | — | 0480-tools-1.js |
| PV | 32423 | 23 | — | 0480-tools-1.js |
| PHYS | 32448 | 144 | — | 0480-tools-1.js |
| sigDigits | 32593 | 8 | — | 0480-tools-1.js |
| sigRound | 32603 | 13 | — | 0480-tools-1.js |
| unitShow | 32617 | 1 | — | 0480-tools-1.js |
| supNum | 32618 | 1 | — | 0480-tools-1.js |
| unitDim | 32621 | 8 | — | 0480-tools-1.js |
| ownPut | 32631 | 7 | — | 0480-tools-1.js |
| closedExpr | 32641 | 1 | — | 0480-tools-1.js |
| physValue | 32642 | 15 | — | 0480-tools-1.js |
| physParse | 32658 | 6 | — | 0480-tools-1.js |
| physSolve | 32665 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32706 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32903 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32904 | 1 | — | 0480-tools-1.js |
| prRng | 32907 | 5 | — | 0480-tools-1.js |
| prGcd | 32912 | 1 | — | 0480-tools-1.js |
| prQ | 32913 | 1 | — | 0480-tools-1.js |
| prQtext | 32914 | 1 | — | 0480-tools-1.js |
| prPoly | 32917 | 9 | — | 0480-tools-1.js |
| prMake | 32927 | 75 | — | 0480-tools-1.js |
| prSteps | 33003 | 1 | — | 0480-tools-1.js |
| prAsk | 33004 | 6 | — | 0480-tools-1.js |
| prAnswer | 33011 | 8 | — | 0480-tools-1.js |
| prParts | 33020 | 7 | — | 0480-tools-1.js |
| prJudge | 33028 | 23 | — | 0480-tools-1.js |
| prHint | 33052 | 11 | — | 0480-tools-1.js |
| prRedo | 33063 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33064 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33065 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33069 | 2 | — | 0480-tools-1.js |
| prIsIT | 33071 | 1 | — | 0480-tools-1.js |
| prSub | 33072 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33073 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33074 | 76 | — | 0480-tools-1.js |
| prAskIT | 33150 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33176 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33188 | 18 | — | 0480-tools-1.js |
| prHintIT | 33207 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33235 | 32 | — | 0480-tools-1.js |
| itGoName | 33383 | 6 | — | 0490-tools-2.js |
| itGo | 33389 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33394 | 23 | — | 0490-tools-2.js |
| openITIndex | 33417 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33431 | 13 | — | 0490-tools-2.js |
| prPrint | 33444 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33454 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33564 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33648 | 1 | — | 0490-tools-2.js |
| cardOf | 33657 | 1 | — | 0490-tools-2.js |
| levelName | 33658 | 1 | — | 0490-tools-2.js |
| openLearn | 33659 | 30 | — | 0490-tools-2.js |
| cardGraph | 33690 | 34 | — | 0490-tools-2.js |
| cardExample | 33728 | 18 | — | 0490-tools-2.js |
| cardSection | 33746 | 1 | — | 0490-tools-2.js |
| symLearned | 33763 | 1 | — | 0490-tools-2.js |
| symDictInto | 33764 | 26 | — | 0490-tools-2.js |
| symExample | 33794 | 7 | — | 0490-tools-2.js |
| symSlider | 33802 | 25 | — | 0490-tools-2.js |
| openSymCard | 33828 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33855 | 33 | — | 0490-tools-2.js |
| openCard | 33889 | 34 | — | 0490-tools-2.js |
| autoArgs | 33924 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33934 | 27 | — | 0490-tools-2.js |
| keyWhere | 33965 | 8 | — | 0490-tools-2.js |
| howShown | 33973 | 1 | — | 0490-tools-2.js |
| howGo | 33974 | 1 | — | 0490-tools-2.js |
| howRow | 33975 | 9 | — | 0490-tools-2.js |
| cardForLine | 33985 | 24 | — | 0490-tools-2.js |
| cardKeys | 34010 | 1 | — | 0490-tools-2.js |
| cardHow | 34015 | 7 | — | 0490-tools-2.js |
| lsE | 34023 | 1 | — | 0490-tools-2.js |
| lsS | 34024 | 1 | — | 0490-tools-2.js |
| ownText | 34026 | 1 | — | 0490-tools-2.js |
| lessonFill | 34037 | 10 | — | 0490-tools-2.js |
| prHow | 34049 | 1 | — | 0490-tools-2.js |
| unitSheet | 34052 | 10 | — | 0490-tools-2.js |
| newestLine | 34065 | 1 | — | 0490-tools-2.js |
| openToolId | 34066 | 1 | — | 0490-tools-2.js |
| open3dTry | 34067 | 7 | — | 0490-tools-2.js |
| needLine | 34074 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34075 | 36 | — | 0490-tools-2.js |
| openAppCard | 34111 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34130 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34135 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34143 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34155 | 8 | — | 0500-lists.js |
| openLists | 34163 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34173 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34240 | 2 | — | 0510-result-actions.js |
| copyActs | 34242 | 1 | — | 0510-result-actions.js |
| valueSheet | 34243 | 6 | — | 0510-result-actions.js |
| resultSheet | 34257 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34270 | 7 | — | 0510-result-actions.js |
| keepResult | 34284 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34458 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34666 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34706 | 1 | — | 0520-settings.js |
| updateChips | 34707 | 14 | — | 0520-settings.js |
| fitBar | 34727 | 8 | — | 0520-settings.js |
| fitEntry | 34749 | 12 | — | 0520-settings.js |
| fieldInSight | 34762 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34772 | 10 | — | 0520-settings.js |
| precisionSheet | 34783 | 14 | — | 0520-settings.js |
| cycle | 34797 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34823 | 5 | — | 0530-about.js |
| shareApp | 34829 | 6 | — | 0530-about.js |
| sendFeedback | 34837 | 9 | — | 0530-about.js |
| openAbout | 34846 | 51 | — | 0530-about.js |
| loadLicenses | 34898 | 10 | — | 0530-about.js |
| openLicenses | 34908 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34938 | 1 | — | 0540-pro.js |
| proPrompt | 34944 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34981 | 5 | — | 0540-pro.js |
| openTerms | 34989 | 1 | — | 0540-pro.js |
| cautionLine | 34995 | 4 | — | 0540-pro.js |
| joinSentences | 35000 | 4 | — | 0540-pro.js |
| PRO_FIXED | 35005 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35017 | 1 | — | 0540-pro.js |
| PRO_LINE | 35019 | 24 | — | 0540-pro.js |
| PRO_INFO | 35044 | 32 | — | 0540-pro.js |
| proFeatures | 35080 | 7 | — | 0540-pro.js |
| proIco | 35110 | 6 | — | 0540-pro.js |
| freeFeatures | 35117 | 6 | — | 0540-pro.js |
| openPro | 35123 | 7 | — | 0540-pro.js |
| proStrip | 35134 | 18 | — | 0540-pro.js |
| fillPro | 35152 | 78 | — | 0540-pro.js |
| buyPro | 35230 | 4 | — | 0540-pro.js |
| restorePro | 35234 | 5 | — | 0540-pro.js |
| proChanged | 35240 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35256 | 30 | — | 0550-export.js |
| plainNumber | 35291 | 4 | — | 0550-export.js |
| clearHistImport | 35303 | 4 | histImport | 0550-export.js |
| importHistory | 35307 | 6 | histImport | 0550-export.js |
| csvContext | 35328 | 6 | — | 0550-export.js |
| readContext | 35334 | 13 | — | 0550-export.js |
| mapSnapshot | 35347 | 1 | — | 0550-export.js |
| fitFormOk | 35352 | 1 | — | 0550-export.js |
| histArith | 35353 | 1 | — | 0550-export.js |
| histValueOk | 35354 | 1 | — | 0550-export.js |
| saysExact | 35357 | 1 | — | 0550-export.js |
| keptValueOk | 35358 | 1 | — | 0550-export.js |
| histDec | 35366 | 1 | — | 0550-export.js |
| histKindCell | 35374 | 1 | — | 0550-export.js |
| histValueCell | 35381 | 1 | — | 0550-export.js |
| histSolFits | 35384 | 9 | — | 0550-export.js |
| histValueFits | 35396 | 21 | — | 0550-export.js |
| histToolFromFile | 35421 | 15 | — | 0550-export.js |
| exprForm | 35440 | 1 | — | 0550-export.js |
| histKeyExpr | 35441 | 1 | — | 0550-export.js |
| histFromComma | 35443 | 7 | — | 0550-export.js |
| histFromFile | 35454 | 6 | — | 0550-export.js |
| histExprFromFile | 35463 | 4 | — | 0550-export.js |
| histMinute | 35469 | 1 | — | 0550-export.js |
| histFileSame | 35482 | 23 | — | 0550-export.js |
| histAnswerKey | 35508 | 6 | — | 0550-export.js |
| histSameLine | 35517 | 2 | — | 0550-export.js |
| renumberRead | 35523 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35538 | 6 | — | 0550-export.js |
| parseHistoryFile | 35545 | 92 | — | 0550-export.js |
| histCsvKey | 35662 | 1 | — | 0550-export.js |
| readHistoryFile | 35671 | 85 | histPinned | 0550-export.js |
| historyFileText | 35760 | 1 | — | 0550-export.js |
| exportHistory | 35763 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35794 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35799 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35807 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35817 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35823 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35832 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35850 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35880 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35903 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35910 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35946 | 7 | — | 0570-back-pause.js |
| resetKeys | 35957 | 5 | — | 0570-back-pause.js |
| resetSheet | 35962 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35987 | 12 | — | 0570-back-pause.js |
| undoReady | 36001 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 36005 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 36007 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 36010 | 7 | — | 0570-back-pause.js |
| resetAll | 36017 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36047 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36056 | 23 | — | 0570-back-pause.js |
| defsOf | 36079 | 1 | — | 0570-back-pause.js |
| namesGone | 36081 | 10 | — | 0570-back-pause.js |
| putBackLater | 36094 | 7 | — | 0570-back-pause.js |
| lostSheet | 36103 | 10 | — | 0570-back-pause.js |
| resetUndo | 36113 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36174 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36183 | 4 | — | 0570-back-pause.js |
| plainObj | 36187 | 1 | — | 0570-back-pause.js |
| keptInner | 36189 | 1 | — | 0570-back-pause.js |
| nameOk | 36191 | 1 | — | 0570-back-pause.js |
| textOk | 36192 | 1 | — | 0570-back-pause.js |
| defVarOk | 36193 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36194 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36197 | 2 | — | 0570-back-pause.js |
| backupValue | 36200 | 57 | — | 0570-back-pause.js |
| backupCheck | 36260 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36309 | 4 | — | 0570-back-pause.js |
| utf8Size | 36334 | 10 | — | 0570-back-pause.js |
| megabytes | 36344 | 1 | — | 0570-back-pause.js |
| groupedInt | 36345 | 1 | — | 0570-back-pause.js |
| backupOver | 36347 | 35 | — | 0570-back-pause.js |
| backupData | 36383 | 24 | — | 0570-back-pause.js |
| backupExport | 36407 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36444 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36458 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36476 | 13 | — | 0570-back-pause.js |
| backupArrived | 36490 | 7 | — | 0570-back-pause.js |
| backupSheet | 36498 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36528 | 1 | — | 0570-back-pause.js |
| defineEach | 36530 | 13 | — | 0570-back-pause.js |
| backupApply | 36543 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36594 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36595 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36628 | 3 | — | 0580-boot.js |
| activeSkin | 36631 | 1 | — | 0580-boot.js |
| skinFace | 36633 | 6 | — | 0580-boot.js |
| openSettingAt | 36640 | 8 | — | 0580-boot.js |
| openThemes | 36649 | 5 | — | 0580-boot.js |
| closeSkinTip | 36659 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36660 | 21 | skinTip | 0580-boot.js |
| tellBars | 36684 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36694 | 7 | — | 0580-boot.js |
| addKeyHint | 36702 | 4 | — | 0580-boot.js |
| syncKeyHints | 36706 | 6 | — | 0580-boot.js |
| fitKeyHints | 36714 | 13 | — | 0580-boot.js |
| applyTheme | 36728 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36759 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36783 | 20 | — | 0580-boot.js |
| chooseLanguage | 36806 | 5 | — | 0580-boot.js |
| langAutoLabel | 36812 | 5 | — | 0580-boot.js |
| langAutoNote | 36817 | 1 | — | 0580-boot.js |
| setLanguage | 36818 | 25 | — | 0580-boot.js |
| boot | 36867 | 29 | — | 0580-boot.js |
| startupMark | 36901 | 8 | — | 0580-boot.js |
| startEngine | 36909 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
