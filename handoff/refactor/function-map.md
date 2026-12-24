# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,953、ページの関数の一番上の関数 1,647、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22993 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30883 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29914 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24380 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5175 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22737 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25818 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27782 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34446 | 208 | settings | 0520-settings.js |
| openPlot | 13624 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31635 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16547 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25032 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21823 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32694 | 189 | tools | 0480-tools-1.js |
| openWhole | 8962 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19141 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20816 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19907 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16770 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21615 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11331 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29514 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 26171 | 145 | user definitions | 0380-user-definitions.js |
| PHYS | 32436 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16290 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17333 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4650 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16042 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14322 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11499 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2778 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28016 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10692 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2283 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2519 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26343 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8085 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2743 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26471 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29787 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 48 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12448 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36580 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5141 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5141 | 3 | 2 | commit, commitWork |
| skinTip | 36645 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1770 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1797 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1868 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1796 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5141 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11882 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12448 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35288 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3425 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2327 | 6 | 1 | foldKeys |
| dualKeys | 2283 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2238 | 4 | 1 | buildKeypad |
| digitsSeen | 27220 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34801 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2455 | 2 | 1 | progBand |
| previewTimer | 3425 | 2 | 1 | exprChanged |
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
| bindPress | 2152 | 25 | — | 0080-elements-1.js |
| openVarPop | 2180 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2194 | 1 | — | 0080-elements-1.js |
| symPage | 2198 | 23 | — | 0080-elements-1.js |
| symFields | 2222 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2239 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2285 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2308 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2309 | 12 | — | 0080-elements-1.js |
| foldKeys | 2328 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2344 | 35 | — | 0080-elements-1.js |
| setPage | 2379 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2392 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2405 | 9 | — | 0080-elements-1.js |
| progOn | 2425 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2426 | 4 | — | 0080-elements-1.js |
| progType | 2431 | 7 | — | 0080-elements-1.js |
| progInt | 2439 | 5 | — | 0080-elements-1.js |
| progParts | 2444 | 11 | — | 0080-elements-1.js |
| progBand | 2456 | 10 | progEl | 0080-elements-1.js |
| progSave | 2466 | 1 | — | 0080-elements-1.js |
| rpnClean | 2482 | 10 | — | 0080-elements-1.js |
| rpnItem | 2493 | 8 | — | 0080-elements-1.js |
| rpnLine | 2502 | 1 | — | 0080-elements-1.js |
| rpnFill | 2504 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2511 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2518 | 1 | — | 0080-elements-1.js |
| rpnSave | 2520 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2521 | 1 | — | 0080-elements-1.js |
| rpnKey | 2525 | 7 | — | 0080-elements-1.js |
| rpnArg | 2535 | 14 | — | 0080-elements-1.js |
| rpnWork | 2552 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2562 | 1 | — | 0080-elements-1.js |
| rpnTake | 2563 | 15 | — | 0080-elements-1.js |
| rpnOp | 2578 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2603 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2614 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2625 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2631 | 7 | — | 0080-elements-1.js |
| rpnShown | 2642 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2655 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2686 | 6 | — | 0080-elements-1.js |
| progRefresh | 2693 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2698 | 37 | — | 0080-elements-1.js |
| offerUndo | 2744 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2749 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2767 | 8 | — | 0080-elements-1.js |
| tgt | 2779 | 1 | — | 0080-elements-1.js |
| targetChanged | 2780 | 1 | — | 0080-elements-1.js |
| boxSelected | 2782 | 1 | — | 0080-elements-1.js |
| insert | 2783 | 32 | — | 0080-elements-1.js |
| naturalKey | 2820 | 17 | — | 0080-elements-1.js |
| naturalMove | 2839 | 11 | — | 0080-elements-1.js |
| mlOn | 2858 | 1 | — | 0080-elements-1.js |
| mlSetup | 2869 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2900 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2902 | 1 | — | 0080-elements-1.js |
| mlFromField | 2906 | 22 | — | 0080-elements-1.js |
| mlPlain | 2928 | 6 | — | 0080-elements-1.js |
| mlChanged | 2936 | 11 | — | 0080-elements-1.js |
| mlText | 2947 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2948 | 2 | — | 0080-elements-1.js |
| mlWords | 2951 | 5 | — | 0080-elements-1.js |
| mlInsert | 2957 | 10 | — | 0080-elements-1.js |
| mlAction | 2968 | 8 | — | 0080-elements-1.js |
| action | 2976 | 91 | — | 0080-elements-1.js |
| toggleKeyboard | 3068 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3187 | 14 | — | 0080-elements-1.js |
| autosize | 3201 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3223 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3230 | 15 | — | 0080-elements-1.js |
| revealX | 3245 | 15 | — | 0080-elements-1.js |
| focusExpr | 3260 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3278 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3318 | 1 | — | 0086-key-modes.js |
| kmParen | 3320 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3326 | 5 | — | 0086-key-modes.js |
| kmPlace | 3333 | 4 | — | 0086-key-modes.js |
| kmBuild | 3337 | 15 | — | 0086-key-modes.js |
| kmSet | 3352 | 4 | — | 0086-key-modes.js |
| kmSync | 3357 | 18 | — | 0086-key-modes.js |
| kmLeave | 3376 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3380 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3398 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3409 | 6 | — | 0090-elements-2.js |
| normalizeField | 3415 | 7 | — | 0090-elements-2.js |
| noteField | 3432 | 9 | — | 0090-elements-2.js |
| stepField | 3441 | 13 | — | 0090-elements-2.js |
| syncTyping | 3456 | 1 | — | 0090-elements-2.js |
| exprChanged | 3457 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3478 | 1 | — | 0090-elements-2.js |
| asRead | 3479 | 1 | — | 0090-elements-2.js |
| treeProblem | 3481 | 17 | — | 0090-elements-2.js |
| isOpen | 3499 | 1 | — | 0090-elements-2.js |
| updateMathView | 3503 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3533 | 9 | — | 0090-elements-2.js |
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
| putAns | 7517 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7528 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7530 | 1 | — | 0120-giac-3.js |
| hasConstant | 7561 | 4 | — | 0120-giac-3.js |
| rowValue | 7566 | 9 | — | 0120-giac-3.js |
| insertText | 7578 | 1 | — | 0120-giac-3.js |
| wrapValue | 7579 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7582 | 7 | — | 0120-giac-3.js |
| roundHowText | 7590 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7596 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7602 | 1 | — | 0120-giac-3.js |
| sureZeros | 7607 | 5 | — | 0120-giac-3.js |
| farFrom | 7613 | 8 | — | 0120-giac-3.js |
| halfUlp | 7622 | 1 | — | 0120-giac-3.js |
| keptValue | 7630 | 8 | — | 0120-giac-3.js |
| applyUnc | 7640 | 1 | — | 0120-giac-3.js |
| settlePM | 7645 | 1 | — | 0120-giac-3.js |
| settleUnc | 7650 | 22 | — | 0120-giac-3.js |
| pmRight | 7689 | 1 | — | 0120-giac-3.js |
| lossKind | 7690 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7705 | 1 | — | 0120-giac-3.js |
| lossFound | 7709 | 18 | — | 0120-giac-3.js |
| settleLoss | 7729 | 35 | — | 0120-giac-3.js |
| lossPreview | 7766 | 6 | — | 0120-giac-3.js |
| decParts | 7774 | 1 | — | 0120-giac-3.js |
| sigDigits | 7776 | 1 | — | 0120-giac-3.js |
| roundSig | 7778 | 1 | — | 0120-giac-3.js |
| decAgree | 7780 | 1 | — | 0120-giac-3.js |
| curPrecision | 7782 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7786 | 1 | — | 0120-giac-3.js |
| ansBack | 7802 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7820 | 1 | — | 0120-giac-3.js |
| bigGet | 7826 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7829 | 1 | — | 0120-giac-3.js |
| bigTried | 7830 | 1 | — | 0120-giac-3.js |
| hpGet | 7831 | 1 | — | 0120-giac-3.js |
| selUnc | 7835 | 5 | — | 0120-giac-3.js |
| lineUsable | 7841 | 1 | — | 0120-giac-3.js |
| refApprox | 7843 | 6 | — | 0120-giac-3.js |
| refineRefs | 7853 | 36 | — | 0120-giac-3.js |
| askExact | 7895 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7903 | 10 | — | 0120-giac-3.js |
| knowSure | 7915 | 26 | — | 0120-giac-3.js |
| sureRefs | 7942 | 1 | — | 0120-giac-3.js |
| lineAgain | 7948 | 1 | — | 0120-giac-3.js |
| ungrouped | 7949 | 1 | — | 0120-giac-3.js |
| bigExact | 7950 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7991 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8003 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8009 | 4 | — | 0120-giac-3.js |
| insertResult | 8014 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8052 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8061 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8063 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8069 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8070 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8078 | 1 | — | 0120-giac-3.js |
| renderHistory | 8086 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8125 | 4 | — | 0120-giac-3.js |
| drawOlder | 8129 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8144 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8148 | 12 | — | 0120-giac-3.js |
| historyItem | 8161 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8224 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8250 | 16 | — | 0120-giac-3.js |
| oneItems | 8272 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8273 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8274 | 11 | — | 0120-giac-3.js |
| oneLines | 8285 | 14 | — | 0120-giac-3.js |
| edgeFade | 8301 | 6 | — | 0120-giac-3.js |
| fadeSel | 8311 | 1 | — | 0120-giac-3.js |
| fadesIn | 8312 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8325 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8334 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8364 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8415 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8416 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8424 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8459 | 1 | — | 0120-giac-3.js |
| historyMenu | 8460 | 93 | — | 0120-giac-3.js |
| functionOfX | 8556 | 8 | — | 0120-giac-3.js |
| outerParens | 8565 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8584 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8643 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8653 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8663 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8676 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8680 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8692 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8694 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8707 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8710 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8730 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8736 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8737 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8744 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8774 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8775 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8779 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8797 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8915 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8962 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9148 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9210 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9242 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9263 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10377 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10391 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10400 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10401 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10418 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10422 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10423 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10435 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10445 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10507 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10547 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10676 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10718 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10725 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10726 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10738 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10739 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10740 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10741 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10747 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10773 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10781 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10847 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10889 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10898 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10907 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10916 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10926 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10940 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10956 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10961 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10973 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10974 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10976 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10979 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10985 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10998 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10999 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11001 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11008 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11026 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11037 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11042 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11056 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11072 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11086 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11087 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11136 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11138 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11181 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11199 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11207 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11228 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11229 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11242 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11258 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11292 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11306 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11313 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11314 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11326 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11331 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11491 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11501 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11519 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11528 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11549 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11555 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11576 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11582 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11592 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11607 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11639 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11644 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11683 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11713 | 4 | — | 0150-a-line-of-the.js |
| layers | 11717 | 17 | — | 0150-a-line-of-the.js |
| panel | 11736 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11781 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11854 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11862 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11883 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11888 | 14 | — | 0160-examples.js |
| runStarter | 11902 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11912 | 1 | — | 0160-examples.js |
| useExample | 12054 | 5 | — | 0160-examples.js |
| openExamples | 12059 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12093 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12133 | 7 | — | 0170-catalogs.js |
| catName | 12177 | 1 | — | 0170-catalogs.js |
| openCatalog | 12296 | 73 | — | 0170-catalogs.js |
| localName | 12374 | 6 | — | 0170-catalogs.js |
| catalogRow | 12380 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12421 | 11 | — | 0170-catalogs.js |
| useItem | 12432 | 5 | — | 0170-catalogs.js |
| unitText | 12474 | 5 | — | 0170-catalogs.js |
| loadSugData | 12479 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12486 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12514 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12530 | 15 | — | 0170-catalogs.js |
| unitsIn | 12547 | 14 | — | 0170-catalogs.js |
| unitNote | 12561 | 1 | — | 0170-catalogs.js |
| conversionChips | 12596 | 13 | — | 0170-catalogs.js |
| nameChips | 12611 | 40 | — | 0170-catalogs.js |
| unitCategory | 12652 | 4 | — | 0170-catalogs.js |
| showSuggest | 12656 | 11 | — | 0170-catalogs.js |
| applySuggest | 12668 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12689 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12731 | 62 | — | 0170-catalogs.js |
| argContext | 12799 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12817 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12853 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12881 | 1 | — | 0180-plot.js |
| topParts | 12883 | 12 | — | 0180-plot.js |
| topEquals | 12896 | 9 | — | 0180-plot.js |
| polarText | 12906 | 1 | — | 0180-plot.js |
| lineItems | 12908 | 28 | — | 0180-plot.js |
| equal2dKey | 12940 | 1 | — | 0180-plot.js |
| equal2dFor | 12941 | 9 | — | 0180-plot.js |
| plotItems | 12950 | 7 | — | 0180-plot.js |
| itemDefines | 12960 | 1 | — | 0180-plot.js |
| boxKind | 12975 | 1 | — | 0180-plot.js |
| tRange | 12977 | 1 | — | 0180-plot.js |
| sampleCurve | 12979 | 27 | — | 0180-plot.js |
| marchCells | 13008 | 48 | — | 0180-plot.js |
| gridAxis | 13056 | 1 | — | 0180-plot.js |
| computeImplicit | 13058 | 50 | — | 0180-plot.js |
| implicitWindow | 13109 | 8 | — | 0180-plot.js |
| shownExpr | 13120 | 1 | — | 0180-plot.js |
| setItems | 13121 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13161 | 1 | — | 0190-sliders.js |
| sliderLetters | 13163 | 10 | — | 0190-sliders.js |
| withSliders | 13174 | 4 | — | 0190-sliders.js |
| sliderOf | 13181 | 9 | — | 0190-sliders.js |
| sliderSet | 13190 | 5 | — | 0190-sliders.js |
| sliderValues | 13195 | 5 | — | 0190-sliders.js |
| sliderShown | 13200 | 1 | — | 0190-sliders.js |
| sliderBox | 13203 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13331 | 22 | — | 0190-sliders.js |
| sliderGif | 13355 | 39 | — | 0190-sliders.js |
| frameWithBand | 13395 | 12 | — | 0190-sliders.js |
| closedCurve | 13409 | 6 | — | 0190-sliders.js |
| selfCrossings | 13421 | 35 | — | 0190-sliders.js |
| crossesItself | 13456 | 38 | — | 0190-sliders.js |
| overlapShare | 13497 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13533 | 1 | — | 0190-sliders.js |
| curveValue | 13534 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13550 | 23 | — | 0190-sliders.js |
| computeCurves | 13573 | 12 | — | 0190-sliders.js |
| curvesBox | 13586 | 8 | — | 0190-sliders.js |
| drawCurves | 13594 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13614 | 10 | — | 0190-sliders.js |
| openPlot | 13624 | 207 | — | 0190-sliders.js |
| openPlotWith | 13839 | 30 | — | 0190-sliders.js |
| askEngine | 13874 | 4 | — | 0190-sliders.js |
| askNumber | 13883 | 4 | — | 0190-sliders.js |
| askText | 13889 | 1 | — | 0190-sliders.js |
| withoutC | 13893 | 8 | — | 0190-sliders.js |
| applyPending | 13902 | 45 | — | 0190-sliders.js |
| compute | 13947 | 98 | — | 0190-sliders.js |
| autoView | 14045 | 50 | — | 0190-sliders.js |
| ctlRoom | 14096 | 4 | — | 0190-sliders.js |
| withoutRoom | 14101 | 5 | — | 0190-sliders.js |
| gifRoom | 14107 | 5 | — | 0190-sliders.js |
| niceStep | 14112 | 6 | — | 0190-sliders.js |
| fmt | 14119 | 7 | — | 0190-sliders.js |
| gridValues | 14128 | 8 | — | 0190-sliders.js |
| viewOk | 14137 | 4 | — | 0190-sliders.js |
| draw | 14141 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14252 | 27 | — | 0190-sliders.js |
| shortValue | 14281 | 10 | — | 0190-sliders.js |
| zoom | 14291 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14322 | 134 | — | 0190-sliders.js |
| showPoint | 14456 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14482 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14530 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14531 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14536 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14552 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14556 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14557 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14572 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14601 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14611 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14632 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14688 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14689 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14695 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14706 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14717 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14727 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14753 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14769 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14790 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14797 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14804 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14823 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14841 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14843 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14856 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14883 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14885 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14890 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14903 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14911 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14913 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14933 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14956 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14962 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14969 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14988 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15019 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15031 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15044 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15046 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15051 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15057 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15058 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15060 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15061 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15068 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15079 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15107 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15175 | 62 | — | 0230-area.js |
| syncAreaBox | 15238 | 8 | — | 0230-area.js |
| setAreaOpen | 15248 | 11 | — | 0230-area.js |
| revToggled | 15261 | 11 | — | 0230-area.js |
| revFailed | 15280 | 6 | — | 0230-area.js |
| revLit | 15286 | 1 | — | 0230-area.js |
| revTo3d | 15287 | 25 | — | 0230-area.js |
| revHint | 15314 | 13 | — | 0230-area.js |
| revReady | 15329 | 7 | — | 0230-area.js |
| buildShapes | 15340 | 27 | — | 0230-area.js |
| buildShapes2d | 15367 | 1 | — | 0230-area.js |
| drawShape2d | 15370 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15382 | 23 | — | 0230-area.js |
| areaG | 15405 | 1 | — | 0230-area.js |
| areaTyped | 15409 | 1 | — | 0230-area.js |
| areaPairChanged | 15410 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15482 | 16 | — | 0230-area.js |
| findCrossings | 15502 | 35 | — | 0230-area.js |
| crossingsOver | 15540 | 12 | — | 0230-area.js |
| niceNumber | 15554 | 14 | — | 0230-area.js |
| short | 15568 | 1 | — | 0230-area.js |
| splitRoots | 15570 | 8 | — | 0230-area.js |
| computeArea | 15581 | 11 | — | 0230-area.js |
| areaNotDrawn | 15593 | 10 | — | 0230-area.js |
| areaKey | 15604 | 4 | — | 0230-area.js |
| showAreaMode | 15608 | 7 | — | 0230-area.js |
| setAreaMode | 15615 | 11 | — | 0230-area.js |
| revealArea | 15627 | 9 | — | 0230-area.js |
| computeAreaOnly | 15637 | 75 | — | 0230-area.js |
| seriesY | 15714 | 11 | — | 0230-area.js |
| drawArea | 15725 | 88 | — | 0230-area.js |
| fmtK | 15814 | 5 | — | 0230-area.js |
| revState | 15820 | 4 | — | 0230-area.js |
| revUndoable | 15824 | 12 | — | 0230-area.js |
| revRestore | 15836 | 7 | — | 0230-area.js |
| revOpen | 15844 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15863 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15864 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15866 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15871 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15883 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15886 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15901 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15935 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15942 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15950 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15971 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15981 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15985 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16040 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16042 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16180 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16207 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16290 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16436 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16468 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16481 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16497 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16498 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16500 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16512 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16525 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16532 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16536 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16547 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16753 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16770 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16935 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16953 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16956 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16980 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 17000 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17007 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17032 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17045 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17111 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17224 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17259 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17272 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17302 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17324 | 1 | — | 0260-volume.js |
| shapeTo3d | 17326 | 7 | — | 0260-volume.js |
| buildVolume3d | 17333 | 143 | — | 0260-volume.js |
| volumeAuto | 17478 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17490 | 6 | — | 0260-volume.js |
| drawSphere | 17498 | 26 | — | 0260-volume.js |
| clearVolume | 17525 | 8 | — | 0260-volume.js |
| setVolumeShade | 17535 | 15 | — | 0260-volume.js |
| solidNow | 17558 | 7 | — | 0260-volume.js |
| showSolidValues | 17565 | 17 | — | 0260-volume.js |
| solidRefresh | 17583 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17588 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17595 | 30 | — | 0260-volume.js |
| volumeSetup | 17626 | 10 | — | 0260-volume.js |
| realRegion | 17646 | 10 | — | 0260-volume.js |
| findRealRegion | 17656 | 58 | — | 0260-volume.js |
| signChanges | 17715 | 9 | — | 0260-volume.js |
| polar | 17724 | 1 | — | 0260-volume.js |
| regionExpr | 17727 | 6 | — | 0260-volume.js |
| regionNumeric | 17735 | 10 | — | 0260-volume.js |
| regionDigits | 17746 | 1 | — | 0260-volume.js |
| regionExact | 17752 | 1 | — | 0260-volume.js |
| regionIntegral | 17755 | 9 | — | 0260-volume.js |
| aboutValue | 17765 | 1 | — | 0260-volume.js |
| computeVolume | 17768 | 32 | — | 0260-volume.js |
| encOffer | 17803 | 9 | — | 0260-volume.js |
| computeSurface | 17814 | 64 | — | 0260-volume.js |
| encD | 17901 | 1 | — | 0260-volume.js |
| encGrid | 17903 | 5 | — | 0260-volume.js |
| encParts | 17909 | 22 | — | 0260-volume.js |
| encEdge | 17933 | 14 | — | 0260-volume.js |
| nearSimples | 17948 | 12 | — | 0260-volume.js |
| nearSimple | 17960 | 1 | — | 0260-volume.js |
| shiftSq | 17962 | 1 | — | 0260-volume.js |
| encValues | 17964 | 1 | — | 0260-volume.js |
| encRound | 17966 | 39 | — | 0260-volume.js |
| encRect | 18007 | 33 | — | 0260-volume.js |
| encSum | 18042 | 28 | — | 0260-volume.js |
| encNumeric | 18072 | 6 | — | 0260-volume.js |
| encText | 18079 | 12 | — | 0260-volume.js |
| encExpr | 18093 | 13 | — | 0260-volume.js |
| encIntegral | 18108 | 20 | — | 0260-volume.js |
| encRegion | 18131 | 34 | — | 0260-volume.js |
| computeEnclosed | 18166 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18256 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18257 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18270 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18282 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18303 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18305 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18405 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18478 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18495 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18495 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18497 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18504 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18519 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18527 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18533 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18567 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18577 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18589 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18673 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18679 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18688 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18760 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18762 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18771 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18796 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18827 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18893 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18913 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18926 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18937 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18938 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18944 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18994 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18995 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 19001 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19025 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19034 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19065 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19072 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19075 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19082 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19100 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19104 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19128 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19135 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19140 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19141 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19325 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19338 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19388 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19396 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19412 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19446 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19464 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19465 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19472 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19478 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19490 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19495 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19510 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19529 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19550 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19600 | 10 | — | 0290-3d-plot-1.js |
| labText | 19611 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19614 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19615 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19626 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19641 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19646 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19665 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19680 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19709 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19711 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19713 | 1 | — | 0290-3d-plot-1.js |
| digits | 19715 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19725 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19729 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19736 | 29 | — | 0290-3d-plot-1.js |
| digText | 19766 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19775 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19777 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19779 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19783 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19795 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19875 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19884 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19900 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19907 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20080 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20107 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20136 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20157 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20169 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20182 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20195 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20253 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20256 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20285 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20363 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20394 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20435 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20480 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20487 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20493 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20502 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20507 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20513 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20514 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20515 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20519 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20520 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20521 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20529 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20581 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20605 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20662 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20692 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20723 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20747 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20754 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20809 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20816 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21027 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21046 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21089 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21092 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21093 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21095 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21099 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21105 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21220 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21269 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21289 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21424 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21437 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21494 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21615 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21780 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21823 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22023 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22044 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22046 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22057 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22076 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22107 | 1 | — | 0310-3d-plot-3.js |
| pp | 22109 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22112 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22119 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22129 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22136 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22174 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22214 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22222 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22229 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22259 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22261 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22268 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22285 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22299 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22374 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22489 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22559 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22588 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22641 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22666 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22725 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22737 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22989 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22993 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23776 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23789 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23810 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23841 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24061 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24062 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24064 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24073 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24074 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24076 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24079 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24080 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24086 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24097 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24098 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24111 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24144 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24158 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24178 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24201 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24225 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24246 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24261 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24281 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24307 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24317 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24341 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24354 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24380 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24917 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24923 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24925 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24944 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 25002 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25006 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25012 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25020 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25032 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25238 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25241 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25244 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25245 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25246 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25272 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25279 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25291 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25300 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25320 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25343 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25349 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25353 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25372 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25410 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25454 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25488 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25490 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25491 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25497 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25499 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25511 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25524 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25536 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25547 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25566 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25579 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25601 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25608 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25620 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25625 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25670 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25698 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25713 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25750 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25818 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26038 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26063 | 14 | — | 0380-user-definitions.js |
| noteNames | 26078 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26097 | 8 | — | 0380-user-definitions.js |
| noArgument | 26106 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26107 | 27 | — | 0380-user-definitions.js |
| renameDef | 26138 | 9 | — | 0380-user-definitions.js |
| defsNow | 26148 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26154 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26170 | 1 | — | 0380-user-definitions.js |
| openDefs | 26171 | 145 | — | 0380-user-definitions.js |
| updateVarsBtn | 26317 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26325 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26344 | 9 | — | 0390-exchange-rates.js |
| openRates | 26353 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26387 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26397 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26398 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26407 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26418 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26428 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26472 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26493 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26505 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26518 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26531 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26532 | 28 | — | 0400-history-search-selection.js |
| selKey | 26565 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26566 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26590 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26615 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26623 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26652 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26660 | 12 | — | 0400-history-search-selection.js |
| selMore | 26672 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26745 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26750 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26762 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26763 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26779 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26788 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26813 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26838 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26852 | 7 | — | 0410-memory-keys.js |
| showMemory | 26859 | 10 | — | 0410-memory-keys.js |
| memOp | 26875 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26892 | 3 | — | 0410-memory-keys.js |
| memAdd | 26895 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26954 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26959 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26976 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26986 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26992 | 5 | — | 0420-what-is-new.js |
| closeNews | 26999 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 27000 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27051 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27074 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27075 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27078 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27089 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27091 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27120 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27130 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27135 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27144 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27194 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27196 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27212 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27221 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27230 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27248 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27270 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27288 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27297 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27314 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27317 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27323 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27332 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27342 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27353 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27377 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27398 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27399 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27413 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27419 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27425 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27440 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27544 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27551 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27579 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27585 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27594 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27601 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27608 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27610 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27616 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27621 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27626 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27627 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27628 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27637 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27642 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27653 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27660 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27684 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27687 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27704 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27735 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27742 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27745 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27748 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27752 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27763 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27782 | 217 | — | 0440-everyday-calculations.js |
| showTable | 28001 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28019 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28021 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28029 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28032 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28041 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28048 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28055 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28083 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28084 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28088 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28100 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28114 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28176 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28209 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28297 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28310 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28343 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28407 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28409 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28447 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28454 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28456 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28457 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28459 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28459 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28461 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28463 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28466 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28470 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28470 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28472 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28473 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28474 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28476 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28478 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28491 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28495 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28496 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28500 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28559 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28569 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28579 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28677 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28751 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28800 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28874 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28914 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28920 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28978 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28985 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28987 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 29007 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29008 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29009 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29011 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29014 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29015 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29061 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29076 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29080 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29086 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29092 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29138 | 1 | — | 0450-conversion.js |
| fuelFrom | 29139 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29142 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29161 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29163 | 5 | — | 0460-statistics-1.js |
| statNum | 29169 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29184 | 5 | — | 0460-statistics-1.js |
| statVal | 29193 | 4 | — | 0460-statistics-1.js |
| statPlain | 29205 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29216 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29228 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29240 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29253 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29260 | 4 | — | 0460-statistics-1.js |
| statMedian | 29270 | 1 | — | 0460-statistics-1.js |
| statSum | 29274 | 5 | — | 0460-statistics-1.js |
| statOne | 29280 | 17 | — | 0460-statistics-1.js |
| allSame | 29300 | 1 | — | 0460-statistics-1.js |
| statLine | 29303 | 17 | — | 0460-statistics-1.js |
| statR2 | 29322 | 10 | — | 0460-statistics-1.js |
| statModels | 29333 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29450 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29463 | 21 | — | 0460-statistics-1.js |
| slipKey | 29512 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29514 | 155 | — | 0460-statistics-1.js |
| importDecode | 29684 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29701 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29722 | 7 | — | 0460-statistics-1.js |
| importParse | 29730 | 33 | — | 0460-statistics-1.js |
| importFailText | 29763 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29774 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29789 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29864 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29888 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29894 | 2 | — | 0460-statistics-1.js |
| noteWord | 29898 | 1 | — | 0460-statistics-1.js |
| noteUses | 29900 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29914 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30588 | 9 | — | 0460-statistics-1.js |
| DISTS | 30598 | 7 | — | 0460-statistics-1.js |
| distCheck | 30607 | 7 | — | 0460-statistics-1.js |
| distPdf | 30615 | 14 | — | 0460-statistics-1.js |
| distMoments | 30650 | 7 | — | 0470-statistics-2.js |
| distRange | 30657 | 8 | — | 0470-statistics-2.js |
| distExpr | 30671 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30688 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30731 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30759 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30775 | 8 | — | 0470-statistics-2.js |
| tickNum | 30783 | 1 | — | 0470-statistics-2.js |
| binStep | 30787 | 10 | — | 0470-statistics-2.js |
| statPoly | 30798 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30819 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30821 | 1 | — | 0470-statistics-2.js |
| statsNow | 30827 | 1 | — | 0470-statistics-2.js |
| statsWith | 30834 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30846 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30869 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30883 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31621 | 5 | — | 0470-statistics-2.js |
| convertPane | 31628 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31635 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32047 | 1 | — | 0480-tools-1.js |
| toolMatches | 32048 | 6 | — | 0480-tools-1.js |
| toolTexts | 32059 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32072 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32081 | 4 | — | 0480-tools-1.js |
| toolMoment | 32090 | 1 | — | 0480-tools-1.js |
| toolCopy | 32091 | 1 | — | 0480-tools-1.js |
| toolKeep | 32092 | 1 | — | 0480-tools-1.js |
| toolMemo | 32094 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32095 | 1 | — | 0480-tools-1.js |
| itApi | 32096 | 8 | — | 0480-tools-1.js |
| loadCAD | 32105 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32111 | 4 | — | 0480-tools-1.js |
| cadApi | 32115 | 12 | — | 0480-tools-1.js |
| openCAD | 32127 | 4 | — | 0480-tools-1.js |
| pickCad | 32133 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32158 | 8 | — | 0480-tools-1.js |
| cadArrived | 32166 | 26 | — | 0480-tools-1.js |
| loadAR | 32193 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32196 | 4 | — | 0480-tools-1.js |
| arApi | 32202 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32209 | 3 | — | 0480-tools-1.js |
| loadTech | 32215 | 4 | — | 0480-tools-1.js |
| jsonOf | 32219 | 1 | — | 0480-tools-1.js |
| techApi | 32220 | 23 | — | 0480-tools-1.js |
| openTech | 32243 | 3 | — | 0480-tools-1.js |
| addToolLine | 32248 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32262 | 1 | — | 0480-tools-1.js |
| itKindOf | 32267 | 15 | — | 0480-tools-1.js |
| itWork | 32282 | 4 | — | 0480-tools-1.js |
| itPreview | 32287 | 8 | — | 0480-tools-1.js |
| itCommit | 32296 | 8 | — | 0480-tools-1.js |
| updateItBand | 32307 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32323 | 3 | — | 0480-tools-1.js |
| useTool | 32326 | 11 | — | 0480-tools-1.js |
| toolRow | 32337 | 5 | — | 0480-tools-1.js |
| openTools | 32342 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32408 | 2 | — | 0480-tools-1.js |
| PV | 32411 | 23 | — | 0480-tools-1.js |
| PHYS | 32436 | 144 | — | 0480-tools-1.js |
| sigDigits | 32581 | 8 | — | 0480-tools-1.js |
| sigRound | 32591 | 13 | — | 0480-tools-1.js |
| unitShow | 32605 | 1 | — | 0480-tools-1.js |
| supNum | 32606 | 1 | — | 0480-tools-1.js |
| unitDim | 32609 | 8 | — | 0480-tools-1.js |
| ownPut | 32619 | 7 | — | 0480-tools-1.js |
| closedExpr | 32629 | 1 | — | 0480-tools-1.js |
| physValue | 32630 | 15 | — | 0480-tools-1.js |
| physParse | 32646 | 6 | — | 0480-tools-1.js |
| physSolve | 32653 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32694 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32891 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32892 | 1 | — | 0480-tools-1.js |
| prRng | 32895 | 5 | — | 0480-tools-1.js |
| prGcd | 32900 | 1 | — | 0480-tools-1.js |
| prQ | 32901 | 1 | — | 0480-tools-1.js |
| prQtext | 32902 | 1 | — | 0480-tools-1.js |
| prPoly | 32905 | 9 | — | 0480-tools-1.js |
| prMake | 32915 | 75 | — | 0480-tools-1.js |
| prSteps | 32991 | 1 | — | 0480-tools-1.js |
| prAsk | 32992 | 6 | — | 0480-tools-1.js |
| prAnswer | 32999 | 8 | — | 0480-tools-1.js |
| prParts | 33008 | 7 | — | 0480-tools-1.js |
| prJudge | 33016 | 23 | — | 0480-tools-1.js |
| prHint | 33040 | 11 | — | 0480-tools-1.js |
| prRedo | 33051 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33052 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33053 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33057 | 2 | — | 0480-tools-1.js |
| prIsIT | 33059 | 1 | — | 0480-tools-1.js |
| prSub | 33060 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33061 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33062 | 76 | — | 0480-tools-1.js |
| prAskIT | 33138 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33164 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33176 | 18 | — | 0480-tools-1.js |
| prHintIT | 33195 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33223 | 32 | — | 0480-tools-1.js |
| itGoName | 33371 | 6 | — | 0490-tools-2.js |
| itGo | 33377 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33382 | 23 | — | 0490-tools-2.js |
| openITIndex | 33405 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33419 | 13 | — | 0490-tools-2.js |
| prPrint | 33432 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33442 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33552 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33636 | 1 | — | 0490-tools-2.js |
| cardOf | 33645 | 1 | — | 0490-tools-2.js |
| levelName | 33646 | 1 | — | 0490-tools-2.js |
| openLearn | 33647 | 30 | — | 0490-tools-2.js |
| cardGraph | 33678 | 34 | — | 0490-tools-2.js |
| cardExample | 33716 | 18 | — | 0490-tools-2.js |
| cardSection | 33734 | 1 | — | 0490-tools-2.js |
| symLearned | 33751 | 1 | — | 0490-tools-2.js |
| symDictInto | 33752 | 26 | — | 0490-tools-2.js |
| symExample | 33782 | 7 | — | 0490-tools-2.js |
| symSlider | 33790 | 25 | — | 0490-tools-2.js |
| openSymCard | 33816 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33843 | 33 | — | 0490-tools-2.js |
| openCard | 33877 | 34 | — | 0490-tools-2.js |
| autoArgs | 33912 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33922 | 27 | — | 0490-tools-2.js |
| keyWhere | 33953 | 8 | — | 0490-tools-2.js |
| howShown | 33961 | 1 | — | 0490-tools-2.js |
| howGo | 33962 | 1 | — | 0490-tools-2.js |
| howRow | 33963 | 9 | — | 0490-tools-2.js |
| cardForLine | 33973 | 24 | — | 0490-tools-2.js |
| cardKeys | 33998 | 1 | — | 0490-tools-2.js |
| cardHow | 34003 | 7 | — | 0490-tools-2.js |
| lsE | 34011 | 1 | — | 0490-tools-2.js |
| lsS | 34012 | 1 | — | 0490-tools-2.js |
| ownText | 34014 | 1 | — | 0490-tools-2.js |
| lessonFill | 34025 | 10 | — | 0490-tools-2.js |
| prHow | 34037 | 1 | — | 0490-tools-2.js |
| unitSheet | 34040 | 10 | — | 0490-tools-2.js |
| newestLine | 34053 | 1 | — | 0490-tools-2.js |
| openToolId | 34054 | 1 | — | 0490-tools-2.js |
| open3dTry | 34055 | 7 | — | 0490-tools-2.js |
| needLine | 34062 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34063 | 36 | — | 0490-tools-2.js |
| openAppCard | 34099 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34118 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34123 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34131 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34143 | 8 | — | 0500-lists.js |
| openLists | 34151 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34161 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34228 | 2 | — | 0510-result-actions.js |
| copyActs | 34230 | 1 | — | 0510-result-actions.js |
| valueSheet | 34231 | 6 | — | 0510-result-actions.js |
| resultSheet | 34245 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34258 | 7 | — | 0510-result-actions.js |
| keepResult | 34272 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34446 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34654 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34694 | 1 | — | 0520-settings.js |
| updateChips | 34695 | 14 | — | 0520-settings.js |
| fitBar | 34715 | 8 | — | 0520-settings.js |
| fitEntry | 34737 | 12 | — | 0520-settings.js |
| fieldInSight | 34750 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34760 | 10 | — | 0520-settings.js |
| precisionSheet | 34771 | 14 | — | 0520-settings.js |
| cycle | 34785 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34811 | 5 | — | 0530-about.js |
| shareApp | 34817 | 6 | — | 0530-about.js |
| sendFeedback | 34825 | 9 | — | 0530-about.js |
| openAbout | 34834 | 51 | — | 0530-about.js |
| loadLicenses | 34886 | 10 | — | 0530-about.js |
| openLicenses | 34896 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34926 | 1 | — | 0540-pro.js |
| proPrompt | 34932 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34969 | 5 | — | 0540-pro.js |
| openTerms | 34977 | 1 | — | 0540-pro.js |
| cautionLine | 34983 | 4 | — | 0540-pro.js |
| joinSentences | 34988 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34993 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 35005 | 1 | — | 0540-pro.js |
| PRO_LINE | 35007 | 24 | — | 0540-pro.js |
| PRO_INFO | 35032 | 32 | — | 0540-pro.js |
| proFeatures | 35068 | 7 | — | 0540-pro.js |
| proIco | 35098 | 6 | — | 0540-pro.js |
| freeFeatures | 35105 | 6 | — | 0540-pro.js |
| openPro | 35111 | 7 | — | 0540-pro.js |
| proStrip | 35122 | 18 | — | 0540-pro.js |
| fillPro | 35140 | 78 | — | 0540-pro.js |
| buyPro | 35218 | 4 | — | 0540-pro.js |
| restorePro | 35222 | 5 | — | 0540-pro.js |
| proChanged | 35228 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35244 | 30 | — | 0550-export.js |
| plainNumber | 35279 | 4 | — | 0550-export.js |
| clearHistImport | 35291 | 4 | histImport | 0550-export.js |
| importHistory | 35295 | 6 | histImport | 0550-export.js |
| csvContext | 35316 | 6 | — | 0550-export.js |
| readContext | 35322 | 13 | — | 0550-export.js |
| mapSnapshot | 35335 | 1 | — | 0550-export.js |
| fitFormOk | 35340 | 1 | — | 0550-export.js |
| histArith | 35341 | 1 | — | 0550-export.js |
| histValueOk | 35342 | 1 | — | 0550-export.js |
| saysExact | 35345 | 1 | — | 0550-export.js |
| keptValueOk | 35346 | 1 | — | 0550-export.js |
| histDec | 35354 | 1 | — | 0550-export.js |
| histKindCell | 35362 | 1 | — | 0550-export.js |
| histValueCell | 35369 | 1 | — | 0550-export.js |
| histSolFits | 35372 | 9 | — | 0550-export.js |
| histValueFits | 35384 | 21 | — | 0550-export.js |
| histToolFromFile | 35409 | 15 | — | 0550-export.js |
| exprForm | 35428 | 1 | — | 0550-export.js |
| histKeyExpr | 35429 | 1 | — | 0550-export.js |
| histFromComma | 35431 | 7 | — | 0550-export.js |
| histFromFile | 35442 | 6 | — | 0550-export.js |
| histExprFromFile | 35451 | 4 | — | 0550-export.js |
| histMinute | 35457 | 1 | — | 0550-export.js |
| histFileSame | 35470 | 23 | — | 0550-export.js |
| histAnswerKey | 35496 | 6 | — | 0550-export.js |
| histSameLine | 35505 | 2 | — | 0550-export.js |
| renumberRead | 35511 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35526 | 6 | — | 0550-export.js |
| parseHistoryFile | 35533 | 92 | — | 0550-export.js |
| histCsvKey | 35650 | 1 | — | 0550-export.js |
| readHistoryFile | 35659 | 85 | histPinned | 0550-export.js |
| historyFileText | 35748 | 1 | — | 0550-export.js |
| exportHistory | 35751 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35782 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35787 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35795 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35805 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35811 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35820 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35838 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35868 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35891 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35898 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35933 | 7 | — | 0570-back-pause.js |
| resetKeys | 35944 | 5 | — | 0570-back-pause.js |
| resetSheet | 35949 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35974 | 12 | — | 0570-back-pause.js |
| undoReady | 35988 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35992 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35994 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35997 | 7 | — | 0570-back-pause.js |
| resetAll | 36004 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36034 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36043 | 23 | — | 0570-back-pause.js |
| defsOf | 36066 | 1 | — | 0570-back-pause.js |
| namesGone | 36068 | 10 | — | 0570-back-pause.js |
| putBackLater | 36081 | 7 | — | 0570-back-pause.js |
| lostSheet | 36090 | 10 | — | 0570-back-pause.js |
| resetUndo | 36100 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36161 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36170 | 4 | — | 0570-back-pause.js |
| plainObj | 36174 | 1 | — | 0570-back-pause.js |
| keptInner | 36176 | 1 | — | 0570-back-pause.js |
| nameOk | 36178 | 1 | — | 0570-back-pause.js |
| textOk | 36179 | 1 | — | 0570-back-pause.js |
| defVarOk | 36180 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36181 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36184 | 2 | — | 0570-back-pause.js |
| backupValue | 36187 | 57 | — | 0570-back-pause.js |
| backupCheck | 36247 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36296 | 4 | — | 0570-back-pause.js |
| utf8Size | 36321 | 10 | — | 0570-back-pause.js |
| megabytes | 36331 | 1 | — | 0570-back-pause.js |
| groupedInt | 36332 | 1 | — | 0570-back-pause.js |
| backupOver | 36334 | 35 | — | 0570-back-pause.js |
| backupData | 36370 | 24 | — | 0570-back-pause.js |
| backupExport | 36394 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36431 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36445 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36463 | 13 | — | 0570-back-pause.js |
| backupArrived | 36477 | 7 | — | 0570-back-pause.js |
| backupSheet | 36485 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36515 | 1 | — | 0570-back-pause.js |
| defineEach | 36517 | 13 | — | 0570-back-pause.js |
| backupApply | 36530 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36581 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36582 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36615 | 3 | — | 0580-boot.js |
| activeSkin | 36618 | 1 | — | 0580-boot.js |
| skinFace | 36620 | 6 | — | 0580-boot.js |
| openSettingAt | 36627 | 8 | — | 0580-boot.js |
| openThemes | 36636 | 5 | — | 0580-boot.js |
| closeSkinTip | 36646 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36647 | 21 | skinTip | 0580-boot.js |
| tellBars | 36671 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36681 | 7 | — | 0580-boot.js |
| addKeyHint | 36689 | 4 | — | 0580-boot.js |
| syncKeyHints | 36693 | 6 | — | 0580-boot.js |
| fitKeyHints | 36701 | 13 | — | 0580-boot.js |
| applyTheme | 36715 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36746 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36770 | 20 | — | 0580-boot.js |
| chooseLanguage | 36793 | 5 | — | 0580-boot.js |
| langAutoLabel | 36799 | 5 | — | 0580-boot.js |
| langAutoNote | 36804 | 1 | — | 0580-boot.js |
| setLanguage | 36805 | 25 | — | 0580-boot.js |
| boot | 36854 | 29 | — | 0580-boot.js |
| startupMark | 36888 | 8 | — | 0580-boot.js |
| startEngine | 36896 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
