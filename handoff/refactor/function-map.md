# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,947、ページの関数の一番上の関数 1,646、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22987 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30877 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29908 | 669 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24374 | 527 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5169 | 265 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 22731 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 25812 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 27774 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSettings | 34440 | 208 | settings | 0520-settings.js |
| openPlot | 13618 | 207 | sliders (1.15.0) | 0190-sliders.js |
| buildConverter | 31629 | 206 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| curveSolidShape | 16541 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 25026 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21817 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32688 | 189 | tools | 0480-tools-1.js |
| openWhole | 8956 | 186 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19135 | 183 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20810 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19901 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16764 | 162 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21609 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11325 | 159 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 29508 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| PHYS | 32430 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 16284 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 17327 | 143 | volume (3D graph) | 0260-volume.js |
| openDefs | 26165 | 143 | user definitions | 0380-user-definitions.js |
| casTry | 4645 | 140 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| revShells | 16036 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14316 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11493 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1788 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2779 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 28008 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1632 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10686 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1795 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2284 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2520 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26335 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8079 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2744 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26463 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29781 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1792 | 48 | 2 | keepLine, releaseKept |
| histSel | 1770 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1797 | 7 | 2 | liveCell, liveCellOff |
| page | 2079 | 7 | 2 | setPage, settingsChanged |
| sugData | 12442 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1772 | 5 | 2 | memAdd, memOp |
| backupTip | 36574 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1770 | 4 | 2 | closeNews, showNews |
| fromBand | 1798 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5135 | 4 | 2 | commit, commitWork |
| ansLater | 559 | 3 | 2 | ansAgain, ansBack |
| committing | 5135 | 3 | 2 | commit, commitWork |
| skinTip | 36639 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 346 | 2 | 2 | hideToast, toast |
| histQuery | 1770 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1797 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1868 | 2 | 2 | autoFold, foldKeys |
| refitT | 807 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 888 | 1 | 2 | openSettings, saveSettings |
| livePending | 1796 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5135 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11876 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12442 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35282 | 1 | 2 | clearHistImport, importHistory |
| S | 856 | 81 | 1 | openSettings |
| NF | 927 | 44 | 1 | applyNumFmt |
| commaMode | 927 | 34 | 1 | applyNumFmt |
| engineReady | 3422 | 11 | 1 | startEngine |
| ansNos | 1650 | 10 | 1 | setAnsNos |
| PRO | 1198 | 6 | 1 | proChanged |
| keysFolded | 2328 | 6 | 1 | foldKeys |
| dualKeys | 2284 | 5 | 1 | applyDualKeys |
| histTouching | 1811 | 4 | 1 | histTouchEnd |
| rpnKeys | 2239 | 4 | 1 | buildKeypad |
| digitsSeen | 27212 | 4 | 1 | digitsMark |
| histReveal | 1801 | 3 | 1 | revealHistLine |
| pinch | 1928 | 3 | 1 | bindPinch |
| engineName | 34795 | 3 | 1 | startEngine |
| ansFromPage | 569 | 2 | 1 | setAnsFromPage |
| liveRes | 1796 | 2 | 1 | showPreview |
| progEl | 2456 | 2 | 1 | progBand |
| previewTimer | 3422 | 2 | 1 | exprChanged |
| busyTimer | 5135 | 2 | 1 | commitWork |
| flashTimer | 5455 | 2 | 1 | flashRecorded |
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
| mlOn | 2858 | 1 | — | 0080-elements-1.js |
| mlSetup | 2869 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2898 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2900 | 1 | — | 0080-elements-1.js |
| mlFromField | 2903 | 12 | — | 0080-elements-1.js |
| mlChanged | 2916 | 12 | — | 0080-elements-1.js |
| mlWords | 2929 | 5 | — | 0080-elements-1.js |
| mlTeX | 2939 | 15 | — | 0080-elements-1.js |
| mlInsert | 2955 | 11 | — | 0080-elements-1.js |
| mlAction | 2967 | 9 | — | 0080-elements-1.js |
| action | 2976 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3066 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3184 | 14 | — | 0080-elements-1.js |
| autosize | 3198 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3220 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3227 | 15 | — | 0080-elements-1.js |
| revealX | 3242 | 15 | — | 0080-elements-1.js |
| focusExpr | 3257 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3275 | 20 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3315 | 1 | — | 0086-key-modes.js |
| kmParen | 3317 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3323 | 5 | — | 0086-key-modes.js |
| kmPlace | 3330 | 4 | — | 0086-key-modes.js |
| kmBuild | 3334 | 15 | — | 0086-key-modes.js |
| kmSet | 3349 | 4 | — | 0086-key-modes.js |
| kmSync | 3354 | 18 | — | 0086-key-modes.js |
| kmLeave | 3373 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3377 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3395 | 9 | — | 0090-elements-2.js |
| dollarTeX | 3406 | 6 | — | 0090-elements-2.js |
| normalizeField | 3412 | 7 | — | 0090-elements-2.js |
| noteField | 3429 | 9 | — | 0090-elements-2.js |
| stepField | 3438 | 13 | — | 0090-elements-2.js |
| syncTyping | 3453 | 1 | — | 0090-elements-2.js |
| exprChanged | 3454 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3475 | 1 | — | 0090-elements-2.js |
| asRead | 3476 | 1 | — | 0090-elements-2.js |
| treeProblem | 3478 | 16 | — | 0090-elements-2.js |
| isOpen | 3495 | 1 | — | 0090-elements-2.js |
| updateMathView | 3499 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3529 | 8 | — | 0090-elements-2.js |
| mathMarks | 3540 | 9 | — | 0090-elements-2.js |
| naturalSource | 3552 | 8 | — | 0090-elements-2.js |
| revealAt | 3560 | 10 | — | 0090-elements-2.js |
| revealIn | 3571 | 5 | — | 0090-elements-2.js |
| inputNotes | 3608 | 74 | — | 0090-elements-2.js |
| withNotes | 3684 | 10 | — | 0090-elements-2.js |
| previewFor | 3696 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3721 | 9 | — | 0090-elements-2.js |
| previewRefs | 3733 | 9 | — | 0090-elements-2.js |
| runPreview | 3742 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3779 | 16 | — | 0090-elements-2.js |
| shownText | 3796 | 6 | — | 0090-elements-2.js |
| displayResult | 3802 | 6 | — | 0090-elements-2.js |
| copyResultText | 3810 | 5 | — | 0090-elements-2.js |
| latexOf | 3818 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3852 | 20 | — | 0090-elements-2.js |
| ungroupText | 3874 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3880 | 4 | — | 0090-elements-2.js |
| resultText | 3884 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3895 | 40 | — | 0090-elements-2.js |
| supText | 3948 | 1 | — | 0090-elements-2.js |
| topApprox | 3950 | 13 | — | 0090-elements-2.js |
| resultLines | 3964 | 7 | — | 0090-elements-2.js |
| hasUnits | 3972 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3978 | 7 | — | 0090-elements-2.js |
| numberNodes | 3988 | 41 | — | 0090-elements-2.js |
| plainInto | 4030 | 14 | — | 0090-elements-2.js |
| groupText | 4050 | 14 | — | 0090-elements-2.js |
| mathWords | 4068 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4132 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4163 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4200 | 7 | — | 0090-elements-2.js |
| showResult | 4207 | 20 | — | 0090-elements-2.js |
| showReply | 4227 | 1 | — | 0090-elements-2.js |
| fitLines | 4230 | 33 | — | 0090-elements-2.js |
| isMathWord | 4266 | 1 | — | 0090-elements-2.js |
| mathResult | 4269 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4409 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4410 | 6 | — | 0090-elements-2.js |
| localMessage | 4416 | 13 | — | 0090-elements-2.js |
| sayable | 4437 | 1 | — | 0090-elements-2.js |
| POLE | 4438 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4439 | 1 | — | 0090-elements-2.js |
| typedCall | 4441 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4445 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4456 | 1 | — | 0100-giac-1.js |
| casKind | 4460 | 4 | — | 0100-giac-1.js |
| lateReply | 4464 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4466 | 8 | — | 0100-giac-1.js |
| typedDecimal | 4477 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4478 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4488 | 7 | — | 0100-giac-1.js |
| casHint | 4496 | 13 | — | 0100-giac-1.js |
| casLoad | 4512 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4516 | 9 | — | 0100-giac-1.js |
| casFailText | 4527 | 1 | — | 0100-giac-1.js |
| casPlain | 4534 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4535 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4540 | 6 | — | 0100-giac-1.js |
| casChecks | 4549 | 1 | — | 0100-giac-1.js |
| casSame | 4550 | 1 | — | 0100-giac-1.js |
| casClose | 4550 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4551 | 1 | — | 0100-giac-1.js |
| casCheck | 4551 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4558 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4588 | 21 | — | 0100-giac-1.js |
| casAngled | 4614 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4620 | 12 | — | 0100-giac-1.js |
| casSigned | 4635 | 9 | — | 0100-giac-1.js |
| casTry | 4645 | 140 | casUsed | 0100-giac-1.js |
| withGiac | 4791 | 21 | — | 0100-giac-1.js |
| undoneMessage | 4814 | 64 | — | 0100-giac-1.js |
| whyNone | 4879 | 6 | — | 0100-giac-1.js |
| topArgs | 4886 | 10 | — | 0100-giac-1.js |
| orderNote | 4898 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 4901 | 1 | — | 0100-giac-1.js |
| engineForm | 4902 | 1 | — | 0100-giac-1.js |
| exactAgain | 4913 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4924 | 32 | — | 0100-giac-1.js |
| QUANTITY | 4962 | 15 | — | 0100-giac-1.js |
| quantityName | 4977 | 1 | — | 0100-giac-1.js |
| dimText | 4979 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4991 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4996 | 25 | — | 0100-giac-1.js |
| showPreview | 5029 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5041 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5042 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5043 | 36 | — | 0100-giac-1.js |
| inchHint | 5082 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5093 | 1 | — | 0100-giac-1.js |
| symbolNote | 5096 | 20 | — | 0100-giac-1.js |
| inchNote | 5116 | 11 | — | 0100-giac-1.js |
| cutMessage | 5128 | 6 | — | 0100-giac-1.js |
| commit | 5150 | 13 | committing, stopping | 0100-giac-1.js |
| exactCame | 5166 | 3 | — | 0100-giac-1.js |
| commitWork | 5169 | 265 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5449 | 1 | — | 0100-giac-1.js |
| keptStale | 5450 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5452 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5456 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5463 | 42 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5509 | 19 | — | 0100-giac-1.js |
| releaseKept | 5530 | 31 | kept | 0100-giac-1.js |
| keptCut | 5567 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5618 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5643 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5653 | 16 | — | 0100-giac-1.js |
| definitionMade | 5669 | 24 | — | 0100-giac-1.js |
| setInput | 5693 | 11 | — | 0100-giac-1.js |
| hasAns | 5710 | 1 | — | 0110-giac-2.js |
| ansResolved | 5711 | 14 | — | 0110-giac-2.js |
| ansAgain | 5730 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5754 | 7 | — | 0110-giac-2.js |
| announce | 5786 | 7 | — | 0110-giac-2.js |
| formBoxes | 5819 | 1 | — | 0110-giac-2.js |
| cfRow | 5821 | 1 | — | 0110-giac-2.js |
| cfCol | 5822 | 1 | — | 0110-giac-2.js |
| cfOp | 5823 | 1 | — | 0110-giac-2.js |
| cfBig | 5824 | 1 | — | 0110-giac-2.js |
| cfT | 5825 | 1 | — | 0110-giac-2.js |
| cfLbl | 5826 | 1 | — | 0110-giac-2.js |
| textWidth | 5926 | 1 | — | 0110-giac-2.js |
| cfTeX | 5928 | 1 | — | 0110-giac-2.js |
| renderTeX | 5929 | 4 | — | 0110-giac-2.js |
| scanBox | 5937 | 11 | — | 0110-giac-2.js |
| boxText | 5949 | 5 | — | 0110-giac-2.js |
| isName | 5954 | 1 | — | 0110-giac-2.js |
| asUnknown | 5957 | 5 | — | 0110-giac-2.js |
| formUnknown | 5965 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5967 | 9 | — | 0110-giac-2.js |
| formVar | 5977 | 5 | — | 0110-giac-2.js |
| formValue | 5982 | 10 | — | 0110-giac-2.js |
| eqNames | 5993 | 4 | — | 0110-giac-2.js |
| countEq | 5997 | 1 | — | 0110-giac-2.js |
| formProblems | 5999 | 36 | — | 0110-giac-2.js |
| formMissing | 6036 | 9 | — | 0110-giac-2.js |
| openForm | 6046 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6169 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6231 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6255 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6305 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6309 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6344 | 7 | — | 0110-giac-2.js |
| showCellPos | 6351 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6356 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6384 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6394 | 1 | — | 0110-giac-2.js |
| buildEquations | 6395 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6429 | 2 | — | 0110-giac-2.js |
| removeEquation | 6431 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6442 | 6 | — | 0110-giac-2.js |
| eqSide | 6449 | 5 | — | 0110-giac-2.js |
| solveExpr | 6454 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6468 | 4 | — | 0110-giac-2.js |
| closeForm | 6472 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6484 | 4 | — | 0110-giac-2.js |
| focusBox | 6491 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6500 | 11 | — | 0110-giac-2.js |
| formEnter | 6514 | 17 | — | 0110-giac-2.js |
| formChanged | 6531 | 68 | — | 0110-giac-2.js |
| revealResult | 6603 | 14 | — | 0110-giac-2.js |
| formInsert | 6618 | 17 | — | 0110-giac-2.js |
| formCalculate | 6635 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6668 | 8 | — | 0110-giac-2.js |
| formRestore | 6676 | 8 | — | 0110-giac-2.js |
| formRemember | 6685 | 19 | — | 0110-giac-2.js |
| keepDraft | 6707 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6712 | 5 | — | 0110-giac-2.js |
| formStep | 6718 | 14 | — | 0110-giac-2.js |
| formClear | 6732 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6743 | 23 | — | 0110-giac-2.js |
| matrixCells | 6767 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6777 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6790 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6807 | 11 | — | 0110-giac-2.js |
| pasteValue | 6820 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6828 | 10 | — | 0110-giac-2.js |
| pastedValues | 6839 | 12 | — | 0110-giac-2.js |
| pasteText | 6853 | 6 | — | 0110-giac-2.js |
| clipApi | 6862 | 1 | — | 0110-giac-2.js |
| clipShow | 6865 | 4 | — | 0110-giac-2.js |
| clipLook | 6869 | 8 | — | 0110-giac-2.js |
| clipPaste | 6877 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6890 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6957 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6966 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6995 | 27 | — | 0110-giac-2.js |
| parseBlock | 7022 | 17 | — | 0110-giac-2.js |
| formPaste | 7039 | 42 | — | 0110-giac-2.js |
| splitTop | 7083 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7094 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7137 | 9 | — | 0110-giac-2.js |
| hasX | 7152 | 1 | — | 0110-giac-2.js |
| r6 | 7153 | 1 | — | 0110-giac-2.js |
| eqVars | 7154 | 4 | — | 0110-giac-2.js |
| formGraphable | 7158 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7178 | 12 | — | 0110-giac-2.js |
| around | 7190 | 1 | — | 0110-giac-2.js |
| pairText | 7191 | 1 | — | 0110-giac-2.js |
| formGraph | 7192 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7276 | 11 | — | 0120-giac-3.js |
| plotSystem | 7288 | 15 | — | 0120-giac-3.js |
| matrixRows | 7314 | 15 | — | 0120-giac-3.js |
| graphRoute | 7329 | 39 | — | 0120-giac-3.js |
| graphOf | 7368 | 23 | — | 0120-giac-3.js |
| graphLabel | 7392 | 2 | — | 0120-giac-3.js |
| plottable | 7399 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7408 | 1 | — | 0120-giac-3.js |
| beforeClose | 7410 | 4 | — | 0120-giac-3.js |
| selectBox | 7416 | 17 | — | 0120-giac-3.js |
| firstPart | 7435 | 1 | — | 0120-giac-3.js |
| referenceParts | 7449 | 1 | — | 0120-giac-3.js |
| referenceText | 7450 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7451 | 1 | — | 0120-giac-3.js |
| lineRefs | 7453 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7454 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7481 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7488 | 20 | — | 0120-giac-3.js |
| putAns | 7511 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7522 | 1 | — | 0120-giac-3.js |
| expandHistRefs | 7524 | 1 | — | 0120-giac-3.js |
| hasConstant | 7555 | 4 | — | 0120-giac-3.js |
| rowValue | 7560 | 9 | — | 0120-giac-3.js |
| insertText | 7572 | 1 | — | 0120-giac-3.js |
| wrapValue | 7573 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7576 | 7 | — | 0120-giac-3.js |
| roundHowText | 7584 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7590 | 1 | — | 0120-giac-3.js |
| approxDecimal | 7596 | 1 | — | 0120-giac-3.js |
| sureZeros | 7601 | 5 | — | 0120-giac-3.js |
| farFrom | 7607 | 8 | — | 0120-giac-3.js |
| halfUlp | 7616 | 1 | — | 0120-giac-3.js |
| keptValue | 7624 | 8 | — | 0120-giac-3.js |
| applyUnc | 7634 | 1 | — | 0120-giac-3.js |
| settlePM | 7639 | 1 | — | 0120-giac-3.js |
| settleUnc | 7644 | 22 | — | 0120-giac-3.js |
| pmRight | 7683 | 1 | — | 0120-giac-3.js |
| lossKind | 7684 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7699 | 1 | — | 0120-giac-3.js |
| lossFound | 7703 | 18 | — | 0120-giac-3.js |
| settleLoss | 7723 | 35 | — | 0120-giac-3.js |
| lossPreview | 7760 | 6 | — | 0120-giac-3.js |
| decParts | 7768 | 1 | — | 0120-giac-3.js |
| sigDigits | 7770 | 1 | — | 0120-giac-3.js |
| roundSig | 7772 | 1 | — | 0120-giac-3.js |
| decAgree | 7774 | 1 | — | 0120-giac-3.js |
| curPrecision | 7776 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7780 | 1 | — | 0120-giac-3.js |
| ansBack | 7796 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7814 | 1 | — | 0120-giac-3.js |
| bigGet | 7820 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7823 | 1 | — | 0120-giac-3.js |
| bigTried | 7824 | 1 | — | 0120-giac-3.js |
| hpGet | 7825 | 1 | — | 0120-giac-3.js |
| selUnc | 7829 | 5 | — | 0120-giac-3.js |
| lineUsable | 7835 | 1 | — | 0120-giac-3.js |
| refApprox | 7837 | 6 | — | 0120-giac-3.js |
| refineRefs | 7847 | 36 | — | 0120-giac-3.js |
| askExact | 7889 | 7 | — | 0120-giac-3.js |
| sameAsShown | 7897 | 10 | — | 0120-giac-3.js |
| knowSure | 7909 | 26 | — | 0120-giac-3.js |
| sureRefs | 7936 | 1 | — | 0120-giac-3.js |
| lineAgain | 7942 | 1 | — | 0120-giac-3.js |
| ungrouped | 7943 | 1 | — | 0120-giac-3.js |
| bigExact | 7944 | 28 | — | 0120-giac-3.js |
| endsWithValue | 7985 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7997 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8003 | 4 | — | 0120-giac-3.js |
| insertResult | 8008 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8046 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8055 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8057 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8063 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8064 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8072 | 1 | — | 0120-giac-3.js |
| renderHistory | 8080 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8119 | 4 | — | 0120-giac-3.js |
| drawOlder | 8123 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8138 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8142 | 12 | — | 0120-giac-3.js |
| historyItem | 8155 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8218 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8244 | 16 | — | 0120-giac-3.js |
| oneItems | 8266 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8267 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8268 | 11 | — | 0120-giac-3.js |
| oneLines | 8279 | 14 | — | 0120-giac-3.js |
| edgeFade | 8295 | 6 | — | 0120-giac-3.js |
| fadeSel | 8305 | 1 | — | 0120-giac-3.js |
| fadesIn | 8306 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8319 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8328 | 26 | — | 0120-giac-3.js |
| placeNumbers | 8358 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8409 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8410 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8418 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8453 | 1 | — | 0120-giac-3.js |
| historyMenu | 8454 | 93 | — | 0120-giac-3.js |
| functionOfX | 8550 | 8 | — | 0120-giac-3.js |
| outerParens | 8559 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8578 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8637 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8647 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8657 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8670 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8674 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 8686 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8688 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8701 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8704 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8724 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8730 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8731 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8738 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8768 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8769 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8773 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8791 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8909 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8956 | 186 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9142 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9204 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9236 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9257 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10371 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10385 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10388 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10394 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10395 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10412 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10416 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10417 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10429 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10439 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10501 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10541 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10670 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10712 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10719 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10720 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 10732 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10733 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10734 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10735 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10741 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10767 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10775 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10841 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10883 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10892 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10901 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10910 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10920 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10934 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10950 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10955 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10967 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10968 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10970 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10973 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10979 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 10992 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10993 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10995 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11002 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11020 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11031 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11036 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11050 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11066 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11080 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11081 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11130 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11132 | 38 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11175 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11193 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11201 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11222 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11223 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11236 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11252 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11286 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11300 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11307 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11308 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11320 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11325 | 159 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11485 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11495 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11513 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11522 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11543 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11549 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11570 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11576 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11586 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11601 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11633 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11638 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11677 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 11707 | 4 | — | 0150-a-line-of-the.js |
| layers | 11711 | 17 | — | 0150-a-line-of-the.js |
| panel | 11730 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11775 | 70 | — | 0150-a-line-of-the.js |
| fitTitle | 11848 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11856 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11877 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11882 | 14 | — | 0160-examples.js |
| runStarter | 11896 | 6 | nextOpts | 0160-examples.js |
| inRadians | 11906 | 1 | — | 0160-examples.js |
| useExample | 12048 | 5 | — | 0160-examples.js |
| openExamples | 12053 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12087 | 34 | — | 0170-catalogs.js |
| addRegionCurrency | 12127 | 7 | — | 0170-catalogs.js |
| catName | 12171 | 1 | — | 0170-catalogs.js |
| openCatalog | 12290 | 73 | — | 0170-catalogs.js |
| localName | 12368 | 6 | — | 0170-catalogs.js |
| catalogRow | 12374 | 39 | — | 0170-catalogs.js |
| functionTemplate | 12415 | 11 | — | 0170-catalogs.js |
| useItem | 12426 | 5 | — | 0170-catalogs.js |
| unitText | 12468 | 5 | — | 0170-catalogs.js |
| loadSugData | 12473 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12480 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12508 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12524 | 15 | — | 0170-catalogs.js |
| unitsIn | 12541 | 14 | — | 0170-catalogs.js |
| unitNote | 12555 | 1 | — | 0170-catalogs.js |
| conversionChips | 12590 | 13 | — | 0170-catalogs.js |
| nameChips | 12605 | 40 | — | 0170-catalogs.js |
| unitCategory | 12646 | 4 | — | 0170-catalogs.js |
| showSuggest | 12650 | 11 | — | 0170-catalogs.js |
| applySuggest | 12662 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12683 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12725 | 62 | — | 0170-catalogs.js |
| argContext | 12793 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12811 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12847 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12875 | 1 | — | 0180-plot.js |
| topParts | 12877 | 12 | — | 0180-plot.js |
| topEquals | 12890 | 9 | — | 0180-plot.js |
| polarText | 12900 | 1 | — | 0180-plot.js |
| lineItems | 12902 | 28 | — | 0180-plot.js |
| equal2dKey | 12934 | 1 | — | 0180-plot.js |
| equal2dFor | 12935 | 9 | — | 0180-plot.js |
| plotItems | 12944 | 7 | — | 0180-plot.js |
| itemDefines | 12954 | 1 | — | 0180-plot.js |
| boxKind | 12969 | 1 | — | 0180-plot.js |
| tRange | 12971 | 1 | — | 0180-plot.js |
| sampleCurve | 12973 | 27 | — | 0180-plot.js |
| marchCells | 13002 | 48 | — | 0180-plot.js |
| gridAxis | 13050 | 1 | — | 0180-plot.js |
| computeImplicit | 13052 | 50 | — | 0180-plot.js |
| implicitWindow | 13103 | 8 | — | 0180-plot.js |
| shownExpr | 13114 | 1 | — | 0180-plot.js |
| setItems | 13115 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13155 | 1 | — | 0190-sliders.js |
| sliderLetters | 13157 | 10 | — | 0190-sliders.js |
| withSliders | 13168 | 4 | — | 0190-sliders.js |
| sliderOf | 13175 | 9 | — | 0190-sliders.js |
| sliderSet | 13184 | 5 | — | 0190-sliders.js |
| sliderValues | 13189 | 5 | — | 0190-sliders.js |
| sliderShown | 13194 | 1 | — | 0190-sliders.js |
| sliderBox | 13197 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13325 | 22 | — | 0190-sliders.js |
| sliderGif | 13349 | 39 | — | 0190-sliders.js |
| frameWithBand | 13389 | 12 | — | 0190-sliders.js |
| closedCurve | 13403 | 6 | — | 0190-sliders.js |
| selfCrossings | 13415 | 35 | — | 0190-sliders.js |
| crossesItself | 13450 | 38 | — | 0190-sliders.js |
| overlapShare | 13491 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13527 | 1 | — | 0190-sliders.js |
| curveValue | 13528 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13544 | 23 | — | 0190-sliders.js |
| computeCurves | 13567 | 12 | — | 0190-sliders.js |
| curvesBox | 13580 | 8 | — | 0190-sliders.js |
| drawCurves | 13588 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13608 | 10 | — | 0190-sliders.js |
| openPlot | 13618 | 207 | — | 0190-sliders.js |
| openPlotWith | 13833 | 30 | — | 0190-sliders.js |
| askEngine | 13868 | 4 | — | 0190-sliders.js |
| askNumber | 13877 | 4 | — | 0190-sliders.js |
| askText | 13883 | 1 | — | 0190-sliders.js |
| withoutC | 13887 | 8 | — | 0190-sliders.js |
| applyPending | 13896 | 45 | — | 0190-sliders.js |
| compute | 13941 | 98 | — | 0190-sliders.js |
| autoView | 14039 | 50 | — | 0190-sliders.js |
| ctlRoom | 14090 | 4 | — | 0190-sliders.js |
| withoutRoom | 14095 | 5 | — | 0190-sliders.js |
| gifRoom | 14101 | 5 | — | 0190-sliders.js |
| niceStep | 14106 | 6 | — | 0190-sliders.js |
| fmt | 14113 | 7 | — | 0190-sliders.js |
| gridValues | 14122 | 8 | — | 0190-sliders.js |
| viewOk | 14131 | 4 | — | 0190-sliders.js |
| draw | 14135 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14246 | 27 | — | 0190-sliders.js |
| shortValue | 14275 | 10 | — | 0190-sliders.js |
| zoom | 14285 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14316 | 134 | — | 0190-sliders.js |
| showPoint | 14450 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14476 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14524 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14525 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14530 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14546 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14550 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14551 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14566 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14595 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14605 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14626 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14678 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14682 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14683 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14685 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14689 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14700 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14711 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14721 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14747 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14763 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14784 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14791 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14798 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14817 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14835 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14837 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14850 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14877 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14879 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14884 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14897 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14905 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14907 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14927 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14950 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14956 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14963 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14982 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 15013 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 15025 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 15038 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 15040 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 15045 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 15051 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 15052 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 15054 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 15055 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 15062 | 8 | — | 0220-only-where-the-functions.js |
| curveLength | 15073 | 25 | — | 0220-only-where-the-functions.js |
| computeLength | 15101 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15169 | 62 | — | 0230-area.js |
| syncAreaBox | 15232 | 8 | — | 0230-area.js |
| setAreaOpen | 15242 | 11 | — | 0230-area.js |
| revToggled | 15255 | 11 | — | 0230-area.js |
| revFailed | 15274 | 6 | — | 0230-area.js |
| revLit | 15280 | 1 | — | 0230-area.js |
| revTo3d | 15281 | 25 | — | 0230-area.js |
| revHint | 15308 | 13 | — | 0230-area.js |
| revReady | 15323 | 7 | — | 0230-area.js |
| buildShapes | 15334 | 27 | — | 0230-area.js |
| buildShapes2d | 15361 | 1 | — | 0230-area.js |
| drawShape2d | 15364 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 15376 | 23 | — | 0230-area.js |
| areaG | 15399 | 1 | — | 0230-area.js |
| areaTyped | 15403 | 1 | — | 0230-area.js |
| areaPairChanged | 15404 | 69 | — | 0230-area.js |
| areaEdgeMoved | 15476 | 16 | — | 0230-area.js |
| findCrossings | 15496 | 35 | — | 0230-area.js |
| crossingsOver | 15534 | 12 | — | 0230-area.js |
| niceNumber | 15548 | 14 | — | 0230-area.js |
| short | 15562 | 1 | — | 0230-area.js |
| splitRoots | 15564 | 8 | — | 0230-area.js |
| computeArea | 15575 | 11 | — | 0230-area.js |
| areaNotDrawn | 15587 | 10 | — | 0230-area.js |
| areaKey | 15598 | 4 | — | 0230-area.js |
| showAreaMode | 15602 | 7 | — | 0230-area.js |
| setAreaMode | 15609 | 11 | — | 0230-area.js |
| revealArea | 15621 | 9 | — | 0230-area.js |
| computeAreaOnly | 15631 | 75 | — | 0230-area.js |
| seriesY | 15708 | 11 | — | 0230-area.js |
| drawArea | 15719 | 88 | — | 0230-area.js |
| fmtK | 15808 | 5 | — | 0230-area.js |
| revState | 15814 | 4 | — | 0230-area.js |
| revUndoable | 15818 | 12 | — | 0230-area.js |
| revRestore | 15830 | 7 | — | 0230-area.js |
| revOpen | 15838 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15857 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15858 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15860 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15865 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15877 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15880 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 15895 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15929 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15936 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15944 | 20 | — | 0240-solids-of-revolution.js |
| revConst | 15965 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15975 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15979 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 16034 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 16036 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16174 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16201 | 80 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16284 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 16430 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16462 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16475 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16491 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16492 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16494 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16506 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16519 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16526 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16530 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16541 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16747 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16764 | 162 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16929 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16947 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16950 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16974 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16994 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 17001 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 17026 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 17039 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 17105 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17218 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17253 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17266 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17296 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17318 | 1 | — | 0260-volume.js |
| shapeTo3d | 17320 | 7 | — | 0260-volume.js |
| buildVolume3d | 17327 | 143 | — | 0260-volume.js |
| volumeAuto | 17472 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17484 | 6 | — | 0260-volume.js |
| drawSphere | 17492 | 26 | — | 0260-volume.js |
| clearVolume | 17519 | 8 | — | 0260-volume.js |
| setVolumeShade | 17529 | 15 | — | 0260-volume.js |
| solidNow | 17552 | 7 | — | 0260-volume.js |
| showSolidValues | 17559 | 17 | — | 0260-volume.js |
| solidRefresh | 17577 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17582 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17589 | 30 | — | 0260-volume.js |
| volumeSetup | 17620 | 10 | — | 0260-volume.js |
| realRegion | 17640 | 10 | — | 0260-volume.js |
| findRealRegion | 17650 | 58 | — | 0260-volume.js |
| signChanges | 17709 | 9 | — | 0260-volume.js |
| polar | 17718 | 1 | — | 0260-volume.js |
| regionExpr | 17721 | 6 | — | 0260-volume.js |
| regionNumeric | 17729 | 10 | — | 0260-volume.js |
| regionDigits | 17740 | 1 | — | 0260-volume.js |
| regionExact | 17746 | 1 | — | 0260-volume.js |
| regionIntegral | 17749 | 9 | — | 0260-volume.js |
| aboutValue | 17759 | 1 | — | 0260-volume.js |
| computeVolume | 17762 | 32 | — | 0260-volume.js |
| encOffer | 17797 | 9 | — | 0260-volume.js |
| computeSurface | 17808 | 64 | — | 0260-volume.js |
| encD | 17895 | 1 | — | 0260-volume.js |
| encGrid | 17897 | 5 | — | 0260-volume.js |
| encParts | 17903 | 22 | — | 0260-volume.js |
| encEdge | 17927 | 14 | — | 0260-volume.js |
| nearSimples | 17942 | 12 | — | 0260-volume.js |
| nearSimple | 17954 | 1 | — | 0260-volume.js |
| shiftSq | 17956 | 1 | — | 0260-volume.js |
| encValues | 17958 | 1 | — | 0260-volume.js |
| encRound | 17960 | 39 | — | 0260-volume.js |
| encRect | 18001 | 33 | — | 0260-volume.js |
| encSum | 18036 | 28 | — | 0260-volume.js |
| encNumeric | 18066 | 6 | — | 0260-volume.js |
| encText | 18073 | 12 | — | 0260-volume.js |
| encExpr | 18087 | 13 | — | 0260-volume.js |
| encIntegral | 18102 | 20 | — | 0260-volume.js |
| encRegion | 18125 | 34 | — | 0260-volume.js |
| computeEnclosed | 18160 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18250 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18251 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18264 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18276 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18297 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18299 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18399 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18472 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18489 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18489 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18491 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18498 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18513 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18521 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18527 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18561 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18571 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18583 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18667 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18673 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18682 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18754 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18756 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18765 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18790 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18821 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18887 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18907 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18920 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18931 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18932 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18938 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18988 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18989 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18995 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 19019 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 19028 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 19059 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 19066 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 19069 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 19076 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 19094 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 19098 | 14 | — | 0290-3d-plot-1.js |
| keptLines | 19122 | 6 | — | 0290-3d-plot-1.js |
| viridis | 19129 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 19134 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19135 | 183 | — | 0290-3d-plot-1.js |
| zRange3d | 19319 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19332 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19382 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19390 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19406 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19440 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19458 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19459 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19466 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19472 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19484 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19489 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19504 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19523 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19544 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19594 | 10 | — | 0290-3d-plot-1.js |
| labText | 19605 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19608 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19609 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19620 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19635 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19640 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19659 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19674 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19703 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19705 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19707 | 1 | — | 0290-3d-plot-1.js |
| digits | 19709 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19719 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19723 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19730 | 29 | — | 0290-3d-plot-1.js |
| digText | 19760 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19769 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19771 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19773 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19777 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19789 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19869 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19878 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19894 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19901 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 20074 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 20101 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 20130 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20151 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20163 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20176 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20189 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 20247 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20250 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20279 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20357 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20388 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 20429 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20474 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20481 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20487 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20496 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20501 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20507 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20508 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20509 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20513 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20514 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20515 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20523 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20575 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20599 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20656 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20686 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20717 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20741 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20748 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20803 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20810 | 177 | — | 0300-3d-plot-2.js |
| matLook | 21021 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 21040 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 21083 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 21086 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 21087 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 21089 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 21093 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 21099 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21214 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21263 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21283 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21418 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21431 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21488 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21609 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21774 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21817 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 22017 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 22038 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 22040 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 22051 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 22070 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 22101 | 1 | — | 0310-3d-plot-3.js |
| pp | 22103 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 22106 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 22113 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 22123 | 5 | — | 0310-3d-plot-3.js |
| earClip | 22130 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22168 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22208 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22216 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22223 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22253 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22255 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22262 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22279 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22293 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22368 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22483 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22553 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22582 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22635 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22660 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22719 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22731 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22983 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22987 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23770 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23783 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23804 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23835 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 24055 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 24056 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 24058 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 24067 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 24068 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 24070 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 24073 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 24074 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 24080 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 24091 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 24092 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 24105 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24138 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24152 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24172 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24195 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24219 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24240 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24255 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24275 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24301 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24311 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24335 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24348 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24374 | 527 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24911 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24917 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24919 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24938 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24996 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 25000 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 25006 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 25014 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 25026 | 199 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25232 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25235 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25238 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25239 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25240 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25266 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25273 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25285 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25294 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25314 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25337 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25343 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25347 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25366 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25404 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25448 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25482 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25484 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25485 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25491 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25493 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25505 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25518 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25530 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25541 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25560 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25573 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25595 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25602 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25614 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25619 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25664 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25692 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25707 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25744 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25812 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 26032 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 26057 | 14 | — | 0380-user-definitions.js |
| noteNames | 26072 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 26091 | 8 | — | 0380-user-definitions.js |
| noArgument | 26100 | 1 | — | 0380-user-definitions.js |
| defineAgain | 26101 | 27 | — | 0380-user-definitions.js |
| renameDef | 26132 | 9 | — | 0380-user-definitions.js |
| defsNow | 26142 | 4 | — | 0380-user-definitions.js |
| definitionBack | 26148 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 26164 | 1 | — | 0380-user-definitions.js |
| openDefs | 26165 | 143 | — | 0380-user-definitions.js |
| updateVarsBtn | 26309 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26317 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26336 | 9 | — | 0390-exchange-rates.js |
| openRates | 26345 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26379 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26389 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26390 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26399 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26410 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26420 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26464 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26485 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26497 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26510 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26523 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26524 | 28 | — | 0400-history-search-selection.js |
| selKey | 26557 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26558 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26582 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26607 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26615 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 26644 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26652 | 12 | — | 0400-history-search-selection.js |
| selMore | 26664 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26737 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26742 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26754 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26755 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26771 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26780 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26805 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26830 | 12 | — | 0410-memory-keys.js |
| memDecimal | 26844 | 7 | — | 0410-memory-keys.js |
| showMemory | 26851 | 10 | — | 0410-memory-keys.js |
| memOp | 26867 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26884 | 3 | — | 0410-memory-keys.js |
| memAdd | 26887 | 20 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26946 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 26951 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26968 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26978 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26984 | 5 | — | 0420-what-is-new.js |
| closeNews | 26991 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26992 | 36 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 27043 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 27066 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 27067 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 27070 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 27081 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 27083 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 27112 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 27122 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 27127 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 27136 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 27186 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 27188 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 27204 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 27213 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 27222 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27240 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27262 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27280 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27289 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27306 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27309 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27315 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27324 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27334 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27345 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27369 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27390 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27391 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27405 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27411 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27417 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27432 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27536 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27543 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27571 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27577 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27586 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27593 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 27600 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 27602 | 1 | — | 0440-everyday-calculations.js |
| decOf | 27608 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27613 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27618 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27619 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27620 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27629 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27634 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27645 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27652 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27676 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27679 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27696 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27727 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27734 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27737 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27740 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27744 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27755 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27774 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27993 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 28011 | 1 | — | 0440-everyday-calculations.js |
| csvText | 28013 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 28021 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 28024 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 28033 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 28040 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 28047 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 28075 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 28076 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 28080 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 28092 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 28106 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 28168 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 28201 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 28289 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28302 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28335 | 61 | — | 0440-everyday-calculations.js |
| yearLabel | 28399 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28401 | 32 | — | 0440-everyday-calculations.js |
| investLine | 28439 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28446 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28448 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28449 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28451 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28451 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28453 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28455 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28458 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28462 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28462 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28464 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28465 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28466 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28468 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28470 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 28483 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28487 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28488 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28492 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 28551 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28561 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28571 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28669 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28743 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28792 | 73 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28866 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28906 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28912 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28970 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28977 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28979 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28999 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 29000 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 29001 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 29003 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 29006 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 29007 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 29053 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 29068 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 29072 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 29078 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 29084 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 29130 | 1 | — | 0450-conversion.js |
| fuelFrom | 29131 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 29134 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 29153 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 29155 | 5 | — | 0460-statistics-1.js |
| statNum | 29161 | 12 | — | 0460-statistics-1.js |
| statNumAll | 29176 | 5 | — | 0460-statistics-1.js |
| statVal | 29185 | 4 | — | 0460-statistics-1.js |
| statPlain | 29197 | 3 | — | 0460-statistics-1.js |
| statTextTo | 29208 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29220 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29232 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29245 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29252 | 4 | — | 0460-statistics-1.js |
| statMedian | 29262 | 1 | — | 0460-statistics-1.js |
| statSum | 29266 | 5 | — | 0460-statistics-1.js |
| statOne | 29272 | 17 | — | 0460-statistics-1.js |
| allSame | 29292 | 1 | — | 0460-statistics-1.js |
| statLine | 29295 | 17 | — | 0460-statistics-1.js |
| statR2 | 29314 | 10 | — | 0460-statistics-1.js |
| statModels | 29325 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29444 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29457 | 21 | — | 0460-statistics-1.js |
| slipKey | 29506 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29508 | 155 | — | 0460-statistics-1.js |
| importDecode | 29678 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29695 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29716 | 7 | — | 0460-statistics-1.js |
| importParse | 29724 | 33 | — | 0460-statistics-1.js |
| importFailText | 29757 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29768 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29783 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29858 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29882 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29888 | 2 | — | 0460-statistics-1.js |
| noteWord | 29892 | 1 | — | 0460-statistics-1.js |
| noteUses | 29894 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29908 | 669 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30582 | 9 | — | 0460-statistics-1.js |
| DISTS | 30592 | 7 | — | 0460-statistics-1.js |
| distCheck | 30601 | 7 | — | 0460-statistics-1.js |
| distPdf | 30609 | 14 | — | 0460-statistics-1.js |
| distMoments | 30644 | 7 | — | 0470-statistics-2.js |
| distRange | 30651 | 8 | — | 0470-statistics-2.js |
| distExpr | 30665 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30682 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30725 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30753 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30769 | 8 | — | 0470-statistics-2.js |
| tickNum | 30777 | 1 | — | 0470-statistics-2.js |
| binStep | 30781 | 10 | — | 0470-statistics-2.js |
| statPoly | 30792 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30813 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30815 | 1 | — | 0470-statistics-2.js |
| statsNow | 30821 | 1 | — | 0470-statistics-2.js |
| statsWith | 30828 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30840 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30863 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30877 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31615 | 5 | — | 0470-statistics-2.js |
| convertPane | 31622 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31629 | 206 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 32041 | 1 | — | 0480-tools-1.js |
| toolMatches | 32042 | 6 | — | 0480-tools-1.js |
| toolTexts | 32053 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 32066 | 1 | — | 0480-tools-1.js |
| loadIT0 | 32075 | 4 | — | 0480-tools-1.js |
| toolMoment | 32084 | 1 | — | 0480-tools-1.js |
| toolCopy | 32085 | 1 | — | 0480-tools-1.js |
| toolKeep | 32086 | 1 | — | 0480-tools-1.js |
| toolMemo | 32088 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 32089 | 1 | — | 0480-tools-1.js |
| itApi | 32090 | 8 | — | 0480-tools-1.js |
| loadCAD | 32099 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 32105 | 4 | — | 0480-tools-1.js |
| cadApi | 32109 | 12 | — | 0480-tools-1.js |
| openCAD | 32121 | 4 | — | 0480-tools-1.js |
| pickCad | 32127 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 32152 | 8 | — | 0480-tools-1.js |
| cadArrived | 32160 | 26 | — | 0480-tools-1.js |
| loadAR | 32187 | 1 | — | 0480-tools-1.js |
| loadAR0 | 32190 | 4 | — | 0480-tools-1.js |
| arApi | 32196 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 32203 | 3 | — | 0480-tools-1.js |
| loadTech | 32209 | 4 | — | 0480-tools-1.js |
| jsonOf | 32213 | 1 | — | 0480-tools-1.js |
| techApi | 32214 | 23 | — | 0480-tools-1.js |
| openTech | 32237 | 3 | — | 0480-tools-1.js |
| addToolLine | 32242 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32256 | 1 | — | 0480-tools-1.js |
| itKindOf | 32261 | 15 | — | 0480-tools-1.js |
| itWork | 32276 | 4 | — | 0480-tools-1.js |
| itPreview | 32281 | 8 | — | 0480-tools-1.js |
| itCommit | 32290 | 8 | — | 0480-tools-1.js |
| updateItBand | 32301 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32317 | 3 | — | 0480-tools-1.js |
| useTool | 32320 | 11 | — | 0480-tools-1.js |
| toolRow | 32331 | 5 | — | 0480-tools-1.js |
| openTools | 32336 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32402 | 2 | — | 0480-tools-1.js |
| PV | 32405 | 23 | — | 0480-tools-1.js |
| PHYS | 32430 | 144 | — | 0480-tools-1.js |
| sigDigits | 32575 | 8 | — | 0480-tools-1.js |
| sigRound | 32585 | 13 | — | 0480-tools-1.js |
| unitShow | 32599 | 1 | — | 0480-tools-1.js |
| supNum | 32600 | 1 | — | 0480-tools-1.js |
| unitDim | 32603 | 8 | — | 0480-tools-1.js |
| ownPut | 32613 | 7 | — | 0480-tools-1.js |
| closedExpr | 32623 | 1 | — | 0480-tools-1.js |
| physValue | 32624 | 15 | — | 0480-tools-1.js |
| physParse | 32640 | 6 | — | 0480-tools-1.js |
| physSolve | 32647 | 41 | — | 0480-tools-1.js |
| openPhysicsTool | 32688 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 32885 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32886 | 1 | — | 0480-tools-1.js |
| prRng | 32889 | 5 | — | 0480-tools-1.js |
| prGcd | 32894 | 1 | — | 0480-tools-1.js |
| prQ | 32895 | 1 | — | 0480-tools-1.js |
| prQtext | 32896 | 1 | — | 0480-tools-1.js |
| prPoly | 32899 | 9 | — | 0480-tools-1.js |
| prMake | 32909 | 75 | — | 0480-tools-1.js |
| prSteps | 32985 | 1 | — | 0480-tools-1.js |
| prAsk | 32986 | 6 | — | 0480-tools-1.js |
| prAnswer | 32993 | 8 | — | 0480-tools-1.js |
| prParts | 33002 | 7 | — | 0480-tools-1.js |
| prJudge | 33010 | 23 | — | 0480-tools-1.js |
| prHint | 33034 | 11 | — | 0480-tools-1.js |
| prRedo | 33045 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 33046 | 1 | — | 0480-tools-1.js |
| prRedoDel | 33047 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 33051 | 2 | — | 0480-tools-1.js |
| prIsIT | 33053 | 1 | — | 0480-tools-1.js |
| prSub | 33054 | 1 | — | 0480-tools-1.js |
| prGroup4 | 33055 | 1 | — | 0480-tools-1.js |
| prMakeIT | 33056 | 76 | — | 0480-tools-1.js |
| prAskIT | 33132 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 33158 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 33170 | 18 | — | 0480-tools-1.js |
| prHintIT | 33189 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 33217 | 32 | — | 0480-tools-1.js |
| itGoName | 33365 | 6 | — | 0490-tools-2.js |
| itGo | 33371 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33376 | 23 | — | 0490-tools-2.js |
| openITIndex | 33399 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33413 | 13 | — | 0490-tools-2.js |
| prPrint | 33426 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33436 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33546 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33630 | 1 | — | 0490-tools-2.js |
| cardOf | 33639 | 1 | — | 0490-tools-2.js |
| levelName | 33640 | 1 | — | 0490-tools-2.js |
| openLearn | 33641 | 30 | — | 0490-tools-2.js |
| cardGraph | 33672 | 34 | — | 0490-tools-2.js |
| cardExample | 33710 | 18 | — | 0490-tools-2.js |
| cardSection | 33728 | 1 | — | 0490-tools-2.js |
| symLearned | 33745 | 1 | — | 0490-tools-2.js |
| symDictInto | 33746 | 26 | — | 0490-tools-2.js |
| symExample | 33776 | 7 | — | 0490-tools-2.js |
| symSlider | 33784 | 25 | — | 0490-tools-2.js |
| openSymCard | 33810 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33837 | 33 | — | 0490-tools-2.js |
| openCard | 33871 | 34 | — | 0490-tools-2.js |
| autoArgs | 33906 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33916 | 27 | — | 0490-tools-2.js |
| keyWhere | 33947 | 8 | — | 0490-tools-2.js |
| howShown | 33955 | 1 | — | 0490-tools-2.js |
| howGo | 33956 | 1 | — | 0490-tools-2.js |
| howRow | 33957 | 9 | — | 0490-tools-2.js |
| cardForLine | 33967 | 24 | — | 0490-tools-2.js |
| cardKeys | 33992 | 1 | — | 0490-tools-2.js |
| cardHow | 33997 | 7 | — | 0490-tools-2.js |
| lsE | 34005 | 1 | — | 0490-tools-2.js |
| lsS | 34006 | 1 | — | 0490-tools-2.js |
| ownText | 34008 | 1 | — | 0490-tools-2.js |
| lessonFill | 34019 | 10 | — | 0490-tools-2.js |
| prHow | 34031 | 1 | — | 0490-tools-2.js |
| unitSheet | 34034 | 10 | — | 0490-tools-2.js |
| newestLine | 34047 | 1 | — | 0490-tools-2.js |
| openToolId | 34048 | 1 | — | 0490-tools-2.js |
| open3dTry | 34049 | 7 | — | 0490-tools-2.js |
| needLine | 34056 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 34057 | 36 | — | 0490-tools-2.js |
| openAppCard | 34093 | 9 | — | 0490-tools-2.js |
| ownFormulas | 34112 | 4 | — | 0490-tools-2.js |
| openAreaTool | 34117 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 34125 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 34137 | 8 | — | 0500-lists.js |
| openLists | 34145 | 6 | — | 0500-lists.js |
| recalcWithDigits | 34155 | 50 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 34222 | 2 | — | 0510-result-actions.js |
| copyActs | 34224 | 1 | — | 0510-result-actions.js |
| valueSheet | 34225 | 6 | — | 0510-result-actions.js |
| resultSheet | 34239 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34252 | 7 | — | 0510-result-actions.js |
| keepResult | 34266 | 52 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34440 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34648 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34688 | 1 | — | 0520-settings.js |
| updateChips | 34689 | 14 | — | 0520-settings.js |
| fitBar | 34709 | 8 | — | 0520-settings.js |
| fitEntry | 34731 | 12 | — | 0520-settings.js |
| fieldInSight | 34744 | 6 | — | 0520-settings.js |
| setPrecisionNow | 34754 | 10 | — | 0520-settings.js |
| precisionSheet | 34765 | 14 | — | 0520-settings.js |
| cycle | 34779 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34805 | 5 | — | 0530-about.js |
| shareApp | 34811 | 6 | — | 0530-about.js |
| sendFeedback | 34819 | 9 | — | 0530-about.js |
| openAbout | 34828 | 51 | — | 0530-about.js |
| loadLicenses | 34880 | 10 | — | 0530-about.js |
| openLicenses | 34890 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34920 | 1 | — | 0540-pro.js |
| proPrompt | 34926 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34963 | 5 | — | 0540-pro.js |
| openTerms | 34971 | 1 | — | 0540-pro.js |
| cautionLine | 34977 | 4 | — | 0540-pro.js |
| joinSentences | 34982 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34987 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34999 | 1 | — | 0540-pro.js |
| PRO_LINE | 35001 | 24 | — | 0540-pro.js |
| PRO_INFO | 35026 | 32 | — | 0540-pro.js |
| proFeatures | 35062 | 7 | — | 0540-pro.js |
| proIco | 35092 | 6 | — | 0540-pro.js |
| freeFeatures | 35099 | 6 | — | 0540-pro.js |
| openPro | 35105 | 7 | — | 0540-pro.js |
| proStrip | 35116 | 18 | — | 0540-pro.js |
| fillPro | 35134 | 78 | — | 0540-pro.js |
| buyPro | 35212 | 4 | — | 0540-pro.js |
| restorePro | 35216 | 5 | — | 0540-pro.js |
| proChanged | 35222 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 35238 | 30 | — | 0550-export.js |
| plainNumber | 35273 | 4 | — | 0550-export.js |
| clearHistImport | 35285 | 4 | histImport | 0550-export.js |
| importHistory | 35289 | 6 | histImport | 0550-export.js |
| csvContext | 35310 | 6 | — | 0550-export.js |
| readContext | 35316 | 13 | — | 0550-export.js |
| mapSnapshot | 35329 | 1 | — | 0550-export.js |
| fitFormOk | 35334 | 1 | — | 0550-export.js |
| histArith | 35335 | 1 | — | 0550-export.js |
| histValueOk | 35336 | 1 | — | 0550-export.js |
| saysExact | 35339 | 1 | — | 0550-export.js |
| keptValueOk | 35340 | 1 | — | 0550-export.js |
| histDec | 35348 | 1 | — | 0550-export.js |
| histKindCell | 35356 | 1 | — | 0550-export.js |
| histValueCell | 35363 | 1 | — | 0550-export.js |
| histSolFits | 35366 | 9 | — | 0550-export.js |
| histValueFits | 35378 | 21 | — | 0550-export.js |
| histToolFromFile | 35403 | 15 | — | 0550-export.js |
| exprForm | 35422 | 1 | — | 0550-export.js |
| histKeyExpr | 35423 | 1 | — | 0550-export.js |
| histFromComma | 35425 | 7 | — | 0550-export.js |
| histFromFile | 35436 | 6 | — | 0550-export.js |
| histExprFromFile | 35445 | 4 | — | 0550-export.js |
| histMinute | 35451 | 1 | — | 0550-export.js |
| histFileSame | 35464 | 23 | — | 0550-export.js |
| histAnswerKey | 35490 | 6 | — | 0550-export.js |
| histSameLine | 35499 | 2 | — | 0550-export.js |
| renumberRead | 35505 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35520 | 6 | — | 0550-export.js |
| parseHistoryFile | 35527 | 92 | — | 0550-export.js |
| histCsvKey | 35644 | 1 | — | 0550-export.js |
| readHistoryFile | 35653 | 85 | histPinned | 0550-export.js |
| historyFileText | 35742 | 1 | — | 0550-export.js |
| exportHistory | 35745 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35776 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35781 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35789 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35799 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35805 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35814 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35832 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35862 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35885 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35892 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35927 | 7 | — | 0570-back-pause.js |
| resetKeys | 35938 | 5 | — | 0570-back-pause.js |
| resetSheet | 35943 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35968 | 12 | — | 0570-back-pause.js |
| undoReady | 35982 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35986 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35988 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35991 | 7 | — | 0570-back-pause.js |
| resetAll | 35998 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 36028 | 5 | — | 0570-back-pause.js |
| putBackDefs | 36037 | 23 | — | 0570-back-pause.js |
| defsOf | 36060 | 1 | — | 0570-back-pause.js |
| namesGone | 36062 | 10 | — | 0570-back-pause.js |
| putBackLater | 36075 | 7 | — | 0570-back-pause.js |
| lostSheet | 36084 | 10 | — | 0570-back-pause.js |
| resetUndo | 36094 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 36155 | 7 | — | 0570-back-pause.js |
| backupPartOf | 36164 | 4 | — | 0570-back-pause.js |
| plainObj | 36168 | 1 | — | 0570-back-pause.js |
| keptInner | 36170 | 1 | — | 0570-back-pause.js |
| nameOk | 36172 | 1 | — | 0570-back-pause.js |
| textOk | 36173 | 1 | — | 0570-back-pause.js |
| defVarOk | 36174 | 1 | — | 0570-back-pause.js |
| defFuncOk | 36175 | 1 | — | 0570-back-pause.js |
| symIdsOk | 36178 | 2 | — | 0570-back-pause.js |
| backupValue | 36181 | 57 | — | 0570-back-pause.js |
| backupCheck | 36241 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36290 | 4 | — | 0570-back-pause.js |
| utf8Size | 36315 | 10 | — | 0570-back-pause.js |
| megabytes | 36325 | 1 | — | 0570-back-pause.js |
| groupedInt | 36326 | 1 | — | 0570-back-pause.js |
| backupOver | 36328 | 35 | — | 0570-back-pause.js |
| backupData | 36364 | 24 | — | 0570-back-pause.js |
| backupExport | 36388 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36425 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36439 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36457 | 13 | — | 0570-back-pause.js |
| backupArrived | 36471 | 7 | — | 0570-back-pause.js |
| backupSheet | 36479 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36509 | 1 | — | 0570-back-pause.js |
| defineEach | 36511 | 13 | — | 0570-back-pause.js |
| backupApply | 36524 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36575 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36576 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36609 | 3 | — | 0580-boot.js |
| activeSkin | 36612 | 1 | — | 0580-boot.js |
| skinFace | 36614 | 6 | — | 0580-boot.js |
| openSettingAt | 36621 | 8 | — | 0580-boot.js |
| openThemes | 36630 | 5 | — | 0580-boot.js |
| closeSkinTip | 36640 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36641 | 21 | skinTip | 0580-boot.js |
| tellBars | 36665 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36675 | 7 | — | 0580-boot.js |
| addKeyHint | 36683 | 4 | — | 0580-boot.js |
| syncKeyHints | 36687 | 6 | — | 0580-boot.js |
| fitKeyHints | 36695 | 13 | — | 0580-boot.js |
| applyTheme | 36709 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36740 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36764 | 20 | — | 0580-boot.js |
| chooseLanguage | 36787 | 5 | — | 0580-boot.js |
| langAutoLabel | 36793 | 5 | — | 0580-boot.js |
| langAutoNote | 36798 | 1 | — | 0580-boot.js |
| setLanguage | 36799 | 25 | — | 0580-boot.js |
| boot | 36848 | 29 | — | 0580-boot.js |
| startupMark | 36882 | 8 | — | 0580-boot.js |
| startEngine | 36890 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
