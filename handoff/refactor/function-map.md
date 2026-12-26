# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,597、ページの関数の一番上の関数 1,758、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24285 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32324 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31351 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25701 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5515 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24029 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33211 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29168 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27143 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14380 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36035 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17737 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26356 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23114 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9400 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34339 | 189 | tools | 0480-tools-1.js |
| build3d | 20422 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22107 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21192 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17960 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22906 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11821 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30951 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27512 | 154 | user definitions | 0380-user-definitions.js |
| PHYS | 34041 | 146 | tools | 0480-tools-1.js |
| revShells | 17216 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17480 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18524 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4944 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15083 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11990 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29405 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11142 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27693 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8516 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27806 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31224 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 57 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13132 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38224 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5444 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5444 | 3 | 2 | commit, commitWork |
| skinTip | 38289 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5444 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12479 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13132 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36927 | 1 | 2 | clearHistImport, importHistory |
| S | 859 | 81 | 1 | openSettings |
| NF | 923 | 44 | 1 | applyNumFmt |
| commaMode | 923 | 33 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1655 | 10 | 1 | setAnsNos |
| PRO | 1200 | 6 | 1 | proChanged |
| keysFolded | 2359 | 6 | 1 | foldKeys |
| rpnKeys | 2270 | 5 | 1 | buildKeypad |
| dualKeys | 2315 | 5 | 1 | applyDualKeys |
| histTouching | 1838 | 4 | 1 | histTouchEnd |
| digitsSeen | 28593 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36441 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5444 | 2 | 1 | commitWork |
| flashTimer | 5808 | 2 | 1 | flashRecorded |
| iRad | 15489 | 2 | 1 | computeCurveSolid |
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
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 577 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 788 | 1 | — | 0040-settings.js |
| clampText | 789 | 1 | — | 0040-settings.js |
| textFactor | 790 | 1 | — | 0040-settings.js |
| textScale | 791 | 1 | — | 0040-settings.js |
| histScale | 792 | 1 | — | 0040-settings.js |
| wrapMode | 800 | 1 | — | 0040-settings.js |
| wrapChars | 801 | 1 | — | 0040-settings.js |
| applyWrap | 802 | 5 | — | 0040-settings.js |
| applyTextSize | 811 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 827 | 5 | refitT | 0040-settings.js |
| setTextFactor | 834 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 905 | 4 | — | 0050-number-format.js |
| localeFormat | 912 | 11 | — | 0050-number-format.js |
| groupLike | 930 | 14 | — | 0050-number-format.js |
| applyNumFmt | 945 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 977 | 14 | — | 0050-number-format.js |
| isDigit | 991 | 1 | — | 0050-number-format.js |
| ungroupDots | 997 | 5 | — | 0050-number-format.js |
| unApart | 1005 | 1 | — | 0050-number-format.js |
| toInternal | 1006 | 12 | — | 0050-number-format.js |
| basedPoint | 1019 | 1 | — | 0050-number-format.js |
| toDisplay | 1024 | 1 | — | 0050-number-format.js |
| answerDisplay | 1026 | 1 | — | 0050-number-format.js |
| withSigns | 1027 | 7 | — | 0050-number-format.js |
| displayed | 1034 | 8 | — | 0050-number-format.js |
| mathSource | 1059 | 13 | — | 0050-number-format.js |
| commaMath | 1073 | 17 | — | 0050-number-format.js |
| decSign | 1091 | 1 | — | 0050-number-format.js |
| digitSpaces | 1103 | 27 | — | 0050-number-format.js |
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
| plainerForms | 1494 | 18 | — | 0060-pro.js |
| engineOpts | 1512 | 7 | — | 0060-pro.js |
| timeLimit | 1542 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1560 | 14 | — | 0070-history.js |
| histLineCheck | 1602 | 16 | — | 0070-history.js |
| validAnsNo | 1618 | 1 | — | 0070-history.js |
| histNoOf | 1636 | 1 | — | 0070-history.js |
| numberLines | 1639 | 6 | histNo | 0070-history.js |
| ansSkip | 1654 | 1 | — | 0070-history.js |
| setAnsNos | 1663 | 4 | ansNos | 0070-history.js |
| ansOf | 1669 | 13 | — | 0070-history.js |
| ansFollowHistory | 1684 | 9 | — | 0070-history.js |
| ansOfNow | 1694 | 7 | — | 0070-history.js |
| keepAsAns | 1703 | 15 | — | 0070-history.js |
| ansAgain | 1718 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1741 | 6 | — | 0070-history.js |
| ansNowAt | 1748 | 6 | — | 0070-history.js |
| toAsk | 1769 | 1 | — | 0070-history.js |
| askUses | 1770 | 16 | — | 0070-history.js |
| saveHistoryNow | 1787 | 1 | — | 0070-history.js |
| trimHistory | 1790 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1849 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1855 | 1 | — | 0080-elements-1.js |
| histUser | 1856 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1857 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1883 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1898 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1909 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1931 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1937 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1956 | 1 | — | 0080-elements-1.js |
| pinchApply | 1959 | 9 | — | 0080-elements-1.js |
| freezeLong | 1972 | 9 | — | 0080-elements-1.js |
| thawLong | 1981 | 1 | — | 0080-elements-1.js |
| bindPinch | 1982 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2092 | 1 | — | 0080-elements-1.js |
| makeKey | 2131 | 46 | — | 0080-elements-1.js |
| bindPress | 2180 | 25 | — | 0080-elements-1.js |
| openVarPop | 2208 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2220 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2226 | 1 | — | 0080-elements-1.js |
| symPage | 2230 | 23 | — | 0080-elements-1.js |
| symFields | 2254 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2271 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2317 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2340 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2341 | 12 | — | 0080-elements-1.js |
| foldKeys | 2360 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2376 | 35 | — | 0080-elements-1.js |
| setPage | 2411 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2424 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2437 | 9 | — | 0080-elements-1.js |
| progOn | 2457 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2458 | 4 | — | 0080-elements-1.js |
| progType | 2463 | 7 | — | 0080-elements-1.js |
| progInt | 2471 | 5 | — | 0080-elements-1.js |
| progParts | 2476 | 11 | — | 0080-elements-1.js |
| progBand | 2488 | 10 | progEl | 0080-elements-1.js |
| progSave | 2498 | 1 | — | 0080-elements-1.js |
| rpnClean | 2514 | 10 | — | 0080-elements-1.js |
| rpnItem | 2525 | 8 | — | 0080-elements-1.js |
| rpnLine | 2534 | 1 | — | 0080-elements-1.js |
| rpnFill | 2536 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2543 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2550 | 1 | — | 0080-elements-1.js |
| rpnSave | 2552 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2553 | 1 | — | 0080-elements-1.js |
| rpnKey | 2557 | 7 | — | 0080-elements-1.js |
| rpnArg | 2567 | 14 | — | 0080-elements-1.js |
| rpnWork | 2584 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2594 | 1 | — | 0080-elements-1.js |
| rpnTake | 2595 | 16 | — | 0080-elements-1.js |
| rpnOp | 2611 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2636 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2647 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2658 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2664 | 7 | — | 0080-elements-1.js |
| rpnShown | 2675 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2688 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2717 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2720 | 6 | — | 0080-elements-1.js |
| progRefresh | 2727 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2732 | 37 | — | 0080-elements-1.js |
| offerUndo | 2778 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2783 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2801 | 6 | — | 0080-elements-1.js |
| nfOpts | 2811 | 1 | — | 0080-elements-1.js |
| tgt | 2815 | 1 | — | 0080-elements-1.js |
| boxed | 2815 | 1 | — | 0080-elements-1.js |
| targetChanged | 2818 | 1 | — | 0080-elements-1.js |
| boxSelected | 2820 | 1 | — | 0080-elements-1.js |
| insert | 2823 | 34 | — | 0080-elements-1.js |
| naturalKey | 2862 | 17 | — | 0080-elements-1.js |
| naturalMove | 2881 | 11 | — | 0080-elements-1.js |
| mlOn | 2900 | 1 | — | 0080-elements-1.js |
| mlSetup | 2911 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2942 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2944 | 1 | — | 0080-elements-1.js |
| mlFromField | 2948 | 22 | — | 0080-elements-1.js |
| mlPlain | 2970 | 5 | — | 0080-elements-1.js |
| mlChanged | 2977 | 9 | — | 0080-elements-1.js |
| mlText | 2986 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 2987 | 2 | — | 0080-elements-1.js |
| mlWords | 2990 | 5 | — | 0080-elements-1.js |
| mlInsert | 2996 | 14 | — | 0080-elements-1.js |
| mlAction | 3011 | 8 | — | 0080-elements-1.js |
| action | 3019 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3109 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3228 | 14 | — | 0080-elements-1.js |
| autosize | 3242 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3264 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3271 | 15 | — | 0080-elements-1.js |
| revealX | 3286 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3309 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3344 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3345 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3381 | 1 | — | 0086-key-modes.js |
| kmParen | 3383 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3389 | 5 | — | 0086-key-modes.js |
| kmBuild | 3394 | 12 | — | 0086-key-modes.js |
| kmTitle | 3406 | 1 | — | 0086-key-modes.js |
| kmChoose | 3407 | 5 | — | 0086-key-modes.js |
| kmSet | 3412 | 4 | — | 0086-key-modes.js |
| kmSync | 3417 | 22 | — | 0086-key-modes.js |
| kmLeave | 3440 | 1 | — | 0086-key-modes.js |
| focusExpr | 3441 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3455 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3474 | 9 | — | 0090-elements-2.js |
| givenExpr | 3490 | 21 | — | 0090-elements-2.js |
| normalizeField | 3511 | 7 | — | 0090-elements-2.js |
| noteField | 3528 | 9 | — | 0090-elements-2.js |
| stepField | 3537 | 13 | — | 0090-elements-2.js |
| syncTyping | 3552 | 1 | — | 0090-elements-2.js |
| exprChanged | 3553 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3574 | 1 | — | 0090-elements-2.js |
| asRead | 3575 | 1 | — | 0090-elements-2.js |
| treeProblem | 3577 | 22 | — | 0090-elements-2.js |
| isOpen | 3600 | 1 | — | 0090-elements-2.js |
| updateMathView | 3604 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3637 | 9 | — | 0090-elements-2.js |
| mathMarks | 3649 | 9 | — | 0090-elements-2.js |
| naturalSource | 3662 | 8 | — | 0090-elements-2.js |
| revealAt | 3670 | 10 | — | 0090-elements-2.js |
| revealIn | 3681 | 5 | — | 0090-elements-2.js |
| inputNotes | 3731 | 70 | — | 0090-elements-2.js |
| withNotes | 3803 | 10 | — | 0090-elements-2.js |
| previewFor | 3815 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3840 | 9 | — | 0090-elements-2.js |
| previewRefs | 3852 | 9 | — | 0090-elements-2.js |
| runPreview | 3861 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3898 | 16 | — | 0090-elements-2.js |
| resultOf | 3916 | 1 | — | 0090-elements-2.js |
| shownText | 3917 | 6 | — | 0090-elements-2.js |
| displayResult | 3923 | 6 | — | 0090-elements-2.js |
| copyResultText | 3931 | 5 | — | 0090-elements-2.js |
| latexOf | 3939 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3973 | 20 | — | 0090-elements-2.js |
| ungroupText | 3995 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4001 | 4 | — | 0090-elements-2.js |
| resultText | 4005 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4016 | 40 | — | 0090-elements-2.js |
| supText | 4069 | 1 | — | 0090-elements-2.js |
| topApprox | 4071 | 13 | — | 0090-elements-2.js |
| resultLines | 4085 | 7 | — | 0090-elements-2.js |
| hasUnits | 4093 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4099 | 7 | — | 0090-elements-2.js |
| numberNodes | 4109 | 41 | — | 0090-elements-2.js |
| plainInto | 4151 | 14 | — | 0090-elements-2.js |
| groupText | 4171 | 14 | — | 0090-elements-2.js |
| mathWords | 4189 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4253 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4284 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4321 | 7 | — | 0090-elements-2.js |
| showResult | 4328 | 20 | — | 0090-elements-2.js |
| showReply | 4348 | 1 | — | 0090-elements-2.js |
| fitLines | 4351 | 33 | — | 0090-elements-2.js |
| isMathWord | 4387 | 1 | — | 0090-elements-2.js |
| mathResult | 4390 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4601 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4602 | 6 | — | 0090-elements-2.js |
| argName | 4688 | 8 | — | 0090-elements-2.js |
| argNames | 4696 | 1 | — | 0090-elements-2.js |
| kindText | 4697 | 7 | — | 0090-elements-2.js |
| localMessage | 4706 | 16 | — | 0090-elements-2.js |
| sayable | 4730 | 1 | — | 0090-elements-2.js |
| POLE | 4731 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4732 | 1 | — | 0090-elements-2.js |
| typedCall | 4734 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4738 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4749 | 1 | — | 0100-giac-1.js |
| casKind | 4753 | 4 | — | 0100-giac-1.js |
| lateReply | 4757 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4759 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4772 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4773 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4783 | 7 | — | 0100-giac-1.js |
| casHint | 4791 | 13 | — | 0100-giac-1.js |
| casLoad | 4807 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4811 | 9 | — | 0100-giac-1.js |
| casFailText | 4822 | 1 | — | 0100-giac-1.js |
| casPlain | 4829 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4830 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4835 | 6 | — | 0100-giac-1.js |
| casChecks | 4844 | 1 | — | 0100-giac-1.js |
| casSame | 4845 | 1 | — | 0100-giac-1.js |
| casClose | 4845 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4846 | 1 | — | 0100-giac-1.js |
| casCheck | 4846 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4853 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4883 | 21 | — | 0100-giac-1.js |
| casAngled | 4909 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4915 | 16 | — | 0100-giac-1.js |
| casSigned | 4934 | 9 | — | 0100-giac-1.js |
| casTry | 4944 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5092 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5115 | 64 | — | 0100-giac-1.js |
| whyNone | 5180 | 6 | — | 0100-giac-1.js |
| topArgs | 5187 | 10 | — | 0100-giac-1.js |
| orderNote | 5199 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5202 | 1 | — | 0100-giac-1.js |
| engineForm | 5203 | 1 | — | 0100-giac-1.js |
| exactAgain | 5214 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5225 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5263 | 15 | — | 0100-giac-1.js |
| quantityName | 5278 | 1 | — | 0100-giac-1.js |
| dimText | 5280 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5292 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5297 | 25 | — | 0100-giac-1.js |
| showPreview | 5330 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5342 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5343 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5344 | 36 | — | 0100-giac-1.js |
| inchHint | 5383 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5397 | 1 | — | 0100-giac-1.js |
| symbolNote | 5400 | 21 | — | 0100-giac-1.js |
| inNote | 5422 | 4 | — | 0100-giac-1.js |
| inchNote | 5426 | 10 | — | 0100-giac-1.js |
| cutMessage | 5437 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5459 | 1 | — | 0100-giac-1.js |
| fieldStep | 5460 | 1 | — | 0100-giac-1.js |
| later | 5461 | 1 | — | 0100-giac-1.js |
| waits | 5462 | 1 | — | 0100-giac-1.js |
| commit | 5483 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5502 | 7 | — | 0100-giac-1.js |
| exactCame | 5512 | 3 | — | 0100-giac-1.js |
| commitWork | 5515 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5800 | 1 | — | 0100-giac-1.js |
| keptStale | 5801 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5805 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5809 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5819 | 12 | — | 0100-giac-1.js |
| keepLine | 5831 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5872 | 20 | — | 0100-giac-1.js |
| releaseKept | 5894 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5926 | 1 | — | 0100-giac-1.js |
| keptCut | 5933 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5984 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6009 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6037 | 16 | — | 0100-giac-1.js |
| definitionMade | 6053 | 27 | — | 0100-giac-1.js |
| setInput | 6080 | 12 | — | 0100-giac-1.js |
| hasAns | 6098 | 1 | — | 0110-giac-2.js |
| ansResolved | 6099 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6120 | 7 | — | 0110-giac-2.js |
| announce | 6152 | 7 | — | 0110-giac-2.js |
| formBoxes | 6185 | 1 | — | 0110-giac-2.js |
| cfRow | 6187 | 1 | — | 0110-giac-2.js |
| cfCol | 6188 | 1 | — | 0110-giac-2.js |
| cfOp | 6189 | 1 | — | 0110-giac-2.js |
| cfBig | 6190 | 1 | — | 0110-giac-2.js |
| cfT | 6191 | 1 | — | 0110-giac-2.js |
| cfLbl | 6192 | 1 | — | 0110-giac-2.js |
| textWidth | 6292 | 1 | — | 0110-giac-2.js |
| cfTeX | 6294 | 1 | — | 0110-giac-2.js |
| renderTeX | 6295 | 4 | — | 0110-giac-2.js |
| scanBox | 6303 | 11 | — | 0110-giac-2.js |
| boxText | 6315 | 5 | — | 0110-giac-2.js |
| asUnknown | 6323 | 5 | — | 0110-giac-2.js |
| formUnknown | 6331 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6333 | 9 | — | 0110-giac-2.js |
| formVar | 6343 | 5 | — | 0110-giac-2.js |
| formValue | 6348 | 10 | — | 0110-giac-2.js |
| eqNames | 6359 | 4 | — | 0110-giac-2.js |
| countEq | 6363 | 1 | — | 0110-giac-2.js |
| formProblems | 6365 | 36 | — | 0110-giac-2.js |
| formMissing | 6402 | 9 | — | 0110-giac-2.js |
| openForm | 6412 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6535 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6597 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6621 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6671 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6675 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6710 | 7 | — | 0110-giac-2.js |
| showCellPos | 6717 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6722 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6751 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6761 | 1 | — | 0110-giac-2.js |
| buildEquations | 6762 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6796 | 2 | — | 0110-giac-2.js |
| removeEquation | 6798 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6809 | 6 | — | 0110-giac-2.js |
| eqSide | 6816 | 5 | — | 0110-giac-2.js |
| solveExpr | 6821 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6835 | 4 | — | 0110-giac-2.js |
| closeForm | 6839 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6851 | 4 | — | 0110-giac-2.js |
| focusBox | 6858 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6867 | 11 | — | 0110-giac-2.js |
| formEnter | 6881 | 17 | — | 0110-giac-2.js |
| formChanged | 6898 | 68 | — | 0110-giac-2.js |
| revealResult | 6970 | 14 | — | 0110-giac-2.js |
| formInsert | 6985 | 17 | — | 0110-giac-2.js |
| formCalculate | 7002 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7035 | 8 | — | 0110-giac-2.js |
| formRestore | 7043 | 8 | — | 0110-giac-2.js |
| formRemember | 7052 | 19 | — | 0110-giac-2.js |
| keepDraft | 7074 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7079 | 5 | — | 0110-giac-2.js |
| formStep | 7085 | 14 | — | 0110-giac-2.js |
| formClear | 7099 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7110 | 23 | — | 0110-giac-2.js |
| matrixCells | 7134 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7144 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7157 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7174 | 11 | — | 0110-giac-2.js |
| pasteValue | 7187 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7195 | 10 | — | 0110-giac-2.js |
| pastedValues | 7206 | 12 | — | 0110-giac-2.js |
| pasteText | 7220 | 6 | — | 0110-giac-2.js |
| clipApi | 7229 | 1 | — | 0110-giac-2.js |
| clipShow | 7232 | 4 | — | 0110-giac-2.js |
| clipLook | 7236 | 8 | — | 0110-giac-2.js |
| clipPaste | 7244 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7257 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7324 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7333 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7362 | 27 | — | 0110-giac-2.js |
| parseBlock | 7389 | 17 | — | 0110-giac-2.js |
| formPaste | 7406 | 42 | — | 0110-giac-2.js |
| splitTop | 7450 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7461 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7504 | 9 | — | 0110-giac-2.js |
| hasX | 7519 | 1 | — | 0110-giac-2.js |
| r6 | 7520 | 1 | — | 0110-giac-2.js |
| eqVars | 7521 | 4 | — | 0110-giac-2.js |
| formGraphable | 7525 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7545 | 12 | — | 0110-giac-2.js |
| around | 7557 | 1 | — | 0110-giac-2.js |
| pairText | 7558 | 1 | — | 0110-giac-2.js |
| formGraph | 7559 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7643 | 11 | — | 0120-giac-3.js |
| plotSystem | 7655 | 15 | — | 0120-giac-3.js |
| matrixRows | 7681 | 15 | — | 0120-giac-3.js |
| graphRoute | 7696 | 39 | — | 0120-giac-3.js |
| graphOf | 7735 | 23 | — | 0120-giac-3.js |
| graphLabel | 7759 | 2 | — | 0120-giac-3.js |
| plottable | 7766 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7775 | 1 | — | 0120-giac-3.js |
| beforeClose | 7777 | 4 | — | 0120-giac-3.js |
| selectBox | 7783 | 17 | — | 0120-giac-3.js |
| firstPart | 7802 | 1 | — | 0120-giac-3.js |
| referenceParts | 7816 | 1 | — | 0120-giac-3.js |
| referenceText | 7817 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7818 | 1 | — | 0120-giac-3.js |
| lineRefs | 7820 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7821 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7848 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7870 | 1 | — | 0120-giac-3.js |
| refsPut | 7872 | 22 | — | 0120-giac-3.js |
| putAns | 7898 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7909 | 1 | — | 0120-giac-3.js |
| isOwnName | 7920 | 1 | — | 0120-giac-3.js |
| ansApart | 7921 | 1 | — | 0120-giac-3.js |
| ansFixed | 7922 | 12 | — | 0120-giac-3.js |
| ansNot | 7934 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7948 | 1 | — | 0120-giac-3.js |
| hasConstant | 7981 | 4 | — | 0120-giac-3.js |
| rowValue | 7986 | 9 | — | 0120-giac-3.js |
| insertText | 7999 | 1 | — | 0120-giac-3.js |
| wrapValue | 8000 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8003 | 7 | — | 0120-giac-3.js |
| roundHowText | 8011 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8017 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8023 | 1 | — | 0120-giac-3.js |
| sureZeros | 8028 | 5 | — | 0120-giac-3.js |
| farFrom | 8034 | 8 | — | 0120-giac-3.js |
| halfUlp | 8043 | 1 | — | 0120-giac-3.js |
| keptValue | 8051 | 10 | — | 0120-giac-3.js |
| applyUnc | 8063 | 1 | — | 0120-giac-3.js |
| settlePM | 8068 | 1 | — | 0120-giac-3.js |
| settleUnc | 8073 | 23 | — | 0120-giac-3.js |
| pmRight | 8113 | 1 | — | 0120-giac-3.js |
| lossKind | 8114 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8129 | 1 | — | 0120-giac-3.js |
| lossFound | 8133 | 18 | — | 0120-giac-3.js |
| settleLoss | 8153 | 35 | — | 0120-giac-3.js |
| lossPreview | 8190 | 6 | — | 0120-giac-3.js |
| decParts | 8198 | 1 | — | 0120-giac-3.js |
| sigDigits | 8200 | 1 | — | 0120-giac-3.js |
| roundSig | 8202 | 1 | — | 0120-giac-3.js |
| decAgree | 8204 | 1 | — | 0120-giac-3.js |
| curPrecision | 8206 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8210 | 1 | — | 0120-giac-3.js |
| ansBack | 8226 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8244 | 1 | — | 0120-giac-3.js |
| bigGet | 8250 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8253 | 1 | — | 0120-giac-3.js |
| bigTried | 8254 | 1 | — | 0120-giac-3.js |
| hpGet | 8255 | 1 | — | 0120-giac-3.js |
| selUnc | 8259 | 5 | — | 0120-giac-3.js |
| lineUsable | 8265 | 1 | — | 0120-giac-3.js |
| refApprox | 8267 | 7 | — | 0120-giac-3.js |
| refineRefs | 8278 | 36 | — | 0120-giac-3.js |
| askExact | 8320 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8328 | 10 | — | 0120-giac-3.js |
| knowSure | 8340 | 26 | — | 0120-giac-3.js |
| sureRefs | 8367 | 6 | — | 0120-giac-3.js |
| lineAgain | 8378 | 1 | — | 0120-giac-3.js |
| ungrouped | 8379 | 1 | — | 0120-giac-3.js |
| bigExact | 8380 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8421 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8433 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8439 | 4 | — | 0120-giac-3.js |
| insertResult | 8444 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8483 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8492 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8494 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8500 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8501 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8509 | 1 | — | 0120-giac-3.js |
| renderHistory | 8517 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8556 | 4 | — | 0120-giac-3.js |
| drawOlder | 8560 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8575 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8579 | 12 | — | 0120-giac-3.js |
| historyItem | 8592 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8655 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8681 | 16 | — | 0120-giac-3.js |
| oneItems | 8704 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8705 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8706 | 11 | — | 0120-giac-3.js |
| oneLines | 8717 | 14 | — | 0120-giac-3.js |
| edgeFade | 8733 | 6 | — | 0120-giac-3.js |
| fadeSel | 8743 | 1 | — | 0120-giac-3.js |
| fadesIn | 8744 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8757 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8769 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8800 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8852 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8853 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8861 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8896 | 1 | — | 0120-giac-3.js |
| historyMenu | 8897 | 93 | — | 0120-giac-3.js |
| functionOfX | 8993 | 8 | — | 0120-giac-3.js |
| outerParens | 9002 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9021 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9080 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9090 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9100 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9113 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9118 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9130 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9132 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9145 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9148 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9168 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9174 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9175 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9182 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9212 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9213 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9217 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9235 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9353 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9400 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9591 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9653 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9688 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9709 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10823 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10837 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10840 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10846 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10847 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10864 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10868 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10869 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10881 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10891 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10953 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10993 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11126 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11168 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11175 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11176 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11188 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11189 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11190 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11191 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11197 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11223 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11234 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11248 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11316 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11358 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11367 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11376 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11385 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11395 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11411 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11419 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11425 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11441 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11446 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11458 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11459 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11461 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11464 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11470 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11483 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11484 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11486 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11493 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11511 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11522 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11527 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11541 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11557 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11564 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11572 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11573 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11622 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11624 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11671 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11689 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11697 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11718 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11719 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11732 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11748 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11782 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11796 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11803 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11804 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11816 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11821 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11982 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11992 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12010 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12019 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12040 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12046 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12067 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12073 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12083 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12098 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12130 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12135 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12174 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12204 | 4 | — | 0150-a-line-of-the.js |
| layers | 12208 | 17 | — | 0150-a-line-of-the.js |
| panel | 12227 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12272 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12347 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12355 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12372 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12423 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12453 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12480 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12485 | 14 | — | 0160-examples.js |
| runStarter | 12499 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12509 | 1 | — | 0160-examples.js |
| useExample | 12651 | 4 | — | 0160-examples.js |
| openExamples | 12655 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12691 | 8 | — | 0170-catalogs.js |
| readCatalog | 12699 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12753 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12761 | 7 | — | 0170-catalogs.js |
| catName | 12809 | 1 | — | 0170-catalogs.js |
| openCatalog | 12971 | 68 | — | 0170-catalogs.js |
| localName | 13044 | 8 | — | 0170-catalogs.js |
| catalogRow | 13052 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13092 | 6 | — | 0170-catalogs.js |
| argSep | 13100 | 1 | — | 0170-catalogs.js |
| syntaxText | 13101 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13112 | 4 | — | 0170-catalogs.js |
| useItem | 13116 | 5 | — | 0170-catalogs.js |
| unitText | 13159 | 5 | — | 0170-catalogs.js |
| loadSugData | 13164 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13171 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13199 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13215 | 15 | — | 0170-catalogs.js |
| unitsIn | 13232 | 14 | — | 0170-catalogs.js |
| unitNote | 13246 | 1 | — | 0170-catalogs.js |
| conversionChips | 13274 | 13 | — | 0170-catalogs.js |
| nameChips | 13289 | 40 | — | 0170-catalogs.js |
| unitCategory | 13330 | 4 | — | 0170-catalogs.js |
| showSuggest | 13334 | 11 | — | 0170-catalogs.js |
| applySuggest | 13346 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13373 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13415 | 62 | — | 0170-catalogs.js |
| argContext | 13483 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13501 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13538 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13570 | 1 | — | 0180-plot.js |
| topParts | 13572 | 12 | — | 0180-plot.js |
| topEquals | 13585 | 9 | — | 0180-plot.js |
| polarText | 13595 | 1 | — | 0180-plot.js |
| lineItems | 13597 | 28 | — | 0180-plot.js |
| equal2dKey | 13629 | 1 | — | 0180-plot.js |
| equal2dFor | 13630 | 9 | — | 0180-plot.js |
| plotItems | 13639 | 7 | — | 0180-plot.js |
| itemDefines | 13649 | 1 | — | 0180-plot.js |
| boxKind | 13664 | 1 | — | 0180-plot.js |
| tRange | 13666 | 1 | — | 0180-plot.js |
| sampleCurve | 13668 | 28 | — | 0180-plot.js |
| marchCells | 13698 | 48 | — | 0180-plot.js |
| gridAxis | 13746 | 1 | — | 0180-plot.js |
| computeImplicit | 13748 | 50 | — | 0180-plot.js |
| implicitWindow | 13799 | 8 | — | 0180-plot.js |
| shownExpr | 13810 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13822 | 1 | — | 0190-sliders.js |
| fkLetters | 13825 | 4 | — | 0190-sliders.js |
| sliderLetters | 13829 | 10 | — | 0190-sliders.js |
| withSliders | 13840 | 4 | — | 0190-sliders.js |
| sliderOf | 13847 | 9 | — | 0190-sliders.js |
| sliderSet | 13856 | 5 | — | 0190-sliders.js |
| sliderValues | 13861 | 5 | — | 0190-sliders.js |
| sliderShown | 13866 | 1 | — | 0190-sliders.js |
| sliderBox | 13869 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13997 | 22 | — | 0190-sliders.js |
| sliderGif | 14021 | 39 | — | 0190-sliders.js |
| frameWithBand | 14061 | 12 | — | 0190-sliders.js |
| closedCurve | 14075 | 6 | — | 0190-sliders.js |
| selfCrossings | 14087 | 35 | — | 0190-sliders.js |
| crossesItself | 14122 | 40 | — | 0190-sliders.js |
| polarCover | 14171 | 42 | — | 0190-sliders.js |
| overlapShare | 14213 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14253 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14284 | 1 | — | 0190-sliders.js |
| curveValue | 14285 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14306 | 23 | — | 0190-sliders.js |
| computeCurves | 14329 | 12 | — | 0190-sliders.js |
| curvesBox | 14342 | 8 | — | 0190-sliders.js |
| drawCurves | 14350 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14370 | 10 | — | 0190-sliders.js |
| openPlot | 14380 | 212 | — | 0190-sliders.js |
| openPlotWith | 14600 | 30 | — | 0190-sliders.js |
| askEngine | 14635 | 4 | — | 0190-sliders.js |
| askNumber | 14644 | 4 | — | 0190-sliders.js |
| askText | 14650 | 1 | — | 0190-sliders.js |
| withoutC | 14654 | 8 | — | 0190-sliders.js |
| applyPending | 14663 | 45 | — | 0190-sliders.js |
| compute | 14708 | 98 | — | 0190-sliders.js |
| autoView | 14806 | 50 | — | 0190-sliders.js |
| ctlRoom | 14857 | 4 | — | 0190-sliders.js |
| withoutRoom | 14862 | 5 | — | 0190-sliders.js |
| gifRoom | 14868 | 5 | — | 0190-sliders.js |
| niceStep | 14873 | 6 | — | 0190-sliders.js |
| fmt | 14880 | 7 | — | 0190-sliders.js |
| gridValues | 14889 | 8 | — | 0190-sliders.js |
| viewOk | 14898 | 4 | — | 0190-sliders.js |
| draw | 14902 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15013 | 27 | — | 0190-sliders.js |
| shortValue | 15042 | 10 | — | 0190-sliders.js |
| zoom | 15052 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15083 | 134 | — | 0190-sliders.js |
| showPoint | 15217 | 22 | — | 0190-sliders.js |
| setItems | 15240 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15272 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15320 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15321 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15326 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15342 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15346 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15347 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15362 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15391 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15401 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15426 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15487 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15493 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15499 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15510 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15521 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15531 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15557 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15575 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15599 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15611 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15625 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15633 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15653 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15676 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15684 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15686 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15700 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15726 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15728 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15734 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15757 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15759 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15779 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15802 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15808 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15815 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15837 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15868 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15874 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15884 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15916 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15936 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15938 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15948 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15966 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15974 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15981 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 15998 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16010 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16023 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16025 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16030 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16036 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16037 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16039 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16040 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16047 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16057 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16065 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16117 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16122 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16130 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16145 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16177 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16245 | 62 | — | 0230-area.js |
| syncAreaBox | 16308 | 8 | — | 0230-area.js |
| setAreaOpen | 16318 | 11 | — | 0230-area.js |
| revToggled | 16331 | 11 | — | 0230-area.js |
| revFailed | 16350 | 6 | — | 0230-area.js |
| revLit | 16356 | 1 | — | 0230-area.js |
| revTo3d | 16357 | 25 | — | 0230-area.js |
| revHint | 16384 | 13 | — | 0230-area.js |
| revReady | 16399 | 7 | — | 0230-area.js |
| buildShapes | 16410 | 27 | — | 0230-area.js |
| buildShapes2d | 16437 | 1 | — | 0230-area.js |
| drawShape2d | 16440 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16452 | 23 | — | 0230-area.js |
| areaG | 16475 | 1 | — | 0230-area.js |
| areaTyped | 16479 | 1 | — | 0230-area.js |
| areaPairChanged | 16480 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16552 | 16 | — | 0230-area.js |
| findCrossings | 16572 | 44 | — | 0230-area.js |
| crossingsOver | 16619 | 12 | — | 0230-area.js |
| niceNumber | 16633 | 14 | — | 0230-area.js |
| short | 16647 | 1 | — | 0230-area.js |
| splitRoots | 16649 | 8 | — | 0230-area.js |
| computeArea | 16660 | 11 | — | 0230-area.js |
| areaNotDrawn | 16672 | 10 | — | 0230-area.js |
| areaKey | 16683 | 4 | — | 0230-area.js |
| showAreaMode | 16687 | 7 | — | 0230-area.js |
| setAreaMode | 16694 | 11 | — | 0230-area.js |
| revealArea | 16706 | 9 | — | 0230-area.js |
| computeAreaOnly | 16716 | 95 | — | 0230-area.js |
| seriesY | 16813 | 11 | — | 0230-area.js |
| drawArea | 16824 | 88 | — | 0230-area.js |
| fmtK | 16913 | 5 | — | 0230-area.js |
| revState | 16919 | 4 | — | 0230-area.js |
| revUndoable | 16923 | 12 | — | 0230-area.js |
| revRestore | 16935 | 7 | — | 0230-area.js |
| revOpen | 16943 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16962 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16963 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16965 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16970 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16982 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16985 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16998 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17013 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17062 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17069 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17076 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17087 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17110 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17131 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17145 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17155 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17159 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17214 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17216 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17362 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17389 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17480 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17626 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17658 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17671 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17687 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17688 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17690 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17702 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17715 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17722 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17726 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17737 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17943 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17960 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18126 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18144 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18147 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18171 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18191 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18198 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18223 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18236 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18302 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18415 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18450 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18463 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18493 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18515 | 1 | — | 0260-volume.js |
| shapeTo3d | 18517 | 7 | — | 0260-volume.js |
| buildVolume3d | 18524 | 143 | — | 0260-volume.js |
| volumeAuto | 18669 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18681 | 6 | — | 0260-volume.js |
| drawSphere | 18689 | 26 | — | 0260-volume.js |
| clearVolume | 18716 | 8 | — | 0260-volume.js |
| setVolumeShade | 18726 | 15 | — | 0260-volume.js |
| solidNow | 18749 | 7 | — | 0260-volume.js |
| showSolidValues | 18756 | 17 | — | 0260-volume.js |
| solidRefresh | 18774 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18779 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18786 | 30 | — | 0260-volume.js |
| volumeSetup | 18817 | 10 | — | 0260-volume.js |
| realRegion | 18837 | 10 | — | 0260-volume.js |
| findRealRegion | 18847 | 58 | — | 0260-volume.js |
| signChanges | 18906 | 9 | — | 0260-volume.js |
| polar | 18915 | 1 | — | 0260-volume.js |
| regionExpr | 18918 | 6 | — | 0260-volume.js |
| regionNumeric | 18926 | 10 | — | 0260-volume.js |
| regionDigits | 18937 | 1 | — | 0260-volume.js |
| regionExact | 18943 | 1 | — | 0260-volume.js |
| regionIntegral | 18946 | 8 | — | 0260-volume.js |
| aboutValue | 18955 | 1 | — | 0260-volume.js |
| computeVolume | 18958 | 32 | — | 0260-volume.js |
| encOffer | 18993 | 9 | — | 0260-volume.js |
| computeSurface | 19004 | 71 | — | 0260-volume.js |
| encD | 19098 | 1 | — | 0260-volume.js |
| encGrid | 19100 | 5 | — | 0260-volume.js |
| encParts | 19106 | 22 | — | 0260-volume.js |
| encEdge | 19130 | 14 | — | 0260-volume.js |
| nearSimples | 19145 | 12 | — | 0260-volume.js |
| nearSimple | 19157 | 1 | — | 0260-volume.js |
| shiftSq | 19159 | 1 | — | 0260-volume.js |
| encValues | 19161 | 1 | — | 0260-volume.js |
| encRound | 19163 | 39 | — | 0260-volume.js |
| encRect | 19204 | 33 | — | 0260-volume.js |
| encSum | 19239 | 28 | — | 0260-volume.js |
| encNumeric | 19269 | 6 | — | 0260-volume.js |
| encText | 19276 | 12 | — | 0260-volume.js |
| encExpr | 19290 | 13 | — | 0260-volume.js |
| encIntegral | 19305 | 20 | — | 0260-volume.js |
| encRegion | 19328 | 34 | — | 0260-volume.js |
| computeEnclosed | 19363 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19453 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19454 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19467 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19479 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19500 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19502 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19602 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19675 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19692 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19692 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19694 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19702 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19717 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19725 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19731 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19766 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19776 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19788 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19872 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19878 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19887 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19966 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19968 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19977 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20002 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20033 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20099 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20119 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20132 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20143 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20144 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20150 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20208 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20209 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20209 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20210 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20211 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20212 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20213 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20250 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20264 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20265 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20271 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20295 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20304 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20339 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20346 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20349 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20356 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20374 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20381 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20409 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20416 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20421 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20422 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20610 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20623 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20673 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20681 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20697 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20731 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20749 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20750 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20757 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20763 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20775 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20780 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20795 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20814 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20835 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20885 | 10 | — | 0290-3d-plot-1.js |
| labText | 20896 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20899 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20900 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20911 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20926 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20931 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20950 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20965 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20994 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20996 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20998 | 1 | — | 0290-3d-plot-1.js |
| digits | 21000 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21010 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21014 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21021 | 29 | — | 0290-3d-plot-1.js |
| digText | 21051 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21060 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21062 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21064 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21068 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21080 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21160 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21169 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21185 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21192 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21365 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21392 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21421 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21442 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21454 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21467 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21480 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21538 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21541 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21570 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21648 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21679 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21720 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21765 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21772 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21778 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21787 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21792 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21798 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21799 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21800 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21804 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21805 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21806 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21814 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21866 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21890 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21947 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21977 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22010 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22034 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22041 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22100 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22107 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22318 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22337 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22380 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22383 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22384 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22386 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22390 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22396 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22511 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22560 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22580 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22715 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22728 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22785 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22906 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23071 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23114 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23315 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23336 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23338 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23349 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23368 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23399 | 1 | — | 0310-3d-plot-3.js |
| pp | 23401 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23404 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23411 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23421 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23428 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23466 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23506 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23514 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23521 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23551 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23553 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23560 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23577 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23591 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23666 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23781 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23851 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23880 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23933 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23958 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24017 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24029 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24281 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24285 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25072 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25085 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25106 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25137 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25357 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25358 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25360 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25369 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25370 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25372 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25375 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25376 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25382 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25393 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25394 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25407 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25440 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25454 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25474 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25497 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25521 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25541 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25558 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25563 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25569 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25583 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25584 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25601 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25627 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25638 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25662 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25675 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25701 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26241 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26247 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26249 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26268 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26326 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26330 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26336 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26344 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26356 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26558 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26620 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26623 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26626 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26627 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26628 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26654 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26661 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26673 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26682 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26702 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26725 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26731 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26735 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26754 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26792 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26836 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26870 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26872 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26873 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26879 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26881 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26893 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26906 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26918 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26929 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26948 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26961 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26983 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26990 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27002 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27007 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27052 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27080 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27095 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27143 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27363 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27388 | 14 | — | 0380-user-definitions.js |
| noteNames | 27403 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27422 | 8 | — | 0380-user-definitions.js |
| noArgument | 27431 | 1 | — | 0380-user-definitions.js |
| savedForm | 27433 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27438 | 30 | — | 0380-user-definitions.js |
| renameDef | 27472 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27483 | 5 | — | 0380-user-definitions.js |
| defsNow | 27489 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27495 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27511 | 1 | — | 0380-user-definitions.js |
| openDefs | 27512 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27667 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27675 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27694 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27722 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27732 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27733 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27742 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27753 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27763 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27807 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27828 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27840 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27853 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27866 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27867 | 28 | — | 0400-history-search-selection.js |
| selKey | 27900 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27901 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27925 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27950 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27958 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27987 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27995 | 12 | — | 0400-history-search-selection.js |
| selMore | 28007 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28080 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28085 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28097 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28098 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28114 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28123 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28153 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28167 | 7 | — | 0410-memory-keys.js |
| showMemory | 28174 | 10 | — | 0410-memory-keys.js |
| memOp | 28190 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28209 | 1 | — | 0410-memory-keys.js |
| memRecall | 28218 | 3 | — | 0410-memory-keys.js |
| memAdd | 28223 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28293 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28299 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28316 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28321 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28338 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28348 | 5 | — | 0420-what-is-new.js |
| CARDS | 28355 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28363 | 5 | — | 0420-what-is-new.js |
| closeNews | 28370 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28371 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28415 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28438 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28439 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28442 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28453 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28455 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28484 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28494 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28499 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28508 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28558 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28560 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28576 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28585 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28594 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28602 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28604 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28622 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28644 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28662 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28671 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28688 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28691 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28697 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28706 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28716 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28727 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28752 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28756 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28763 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28784 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28785 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28799 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28805 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28811 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28826 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28930 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28937 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28965 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28971 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28980 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28987 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28994 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28996 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29002 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29007 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29012 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29013 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29014 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29023 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29028 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29039 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29046 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29070 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29073 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29090 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29121 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29128 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29131 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29134 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29138 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29149 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29168 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29390 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29408 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29410 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29418 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29421 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29430 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29437 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29444 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29472 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29473 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29477 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29489 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29503 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29565 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29598 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29685 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29698 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29735 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29737 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29739 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29742 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29749 | 1 | — | 0440-everyday-calculations.js |
| grown | 29752 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29754 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29833 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29835 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29874 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29881 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29893 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29900 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29901 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29903 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29905 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29918 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29922 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29923 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29927 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29986 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29996 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30006 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30104 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30178 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30227 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30304 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30348 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30358 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30417 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30426 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30447 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30454 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30500 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30515 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30519 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30525 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30531 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30578 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30594 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30596 | 5 | — | 0460-statistics-1.js |
| statNum | 30602 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30617 | 5 | — | 0460-statistics-1.js |
| statVal | 30626 | 4 | — | 0460-statistics-1.js |
| statPlain | 30638 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30649 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30661 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30673 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30686 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30693 | 4 | — | 0460-statistics-1.js |
| statMedian | 30703 | 1 | — | 0460-statistics-1.js |
| statSum | 30707 | 5 | — | 0460-statistics-1.js |
| statOne | 30713 | 17 | — | 0460-statistics-1.js |
| allSame | 30733 | 1 | — | 0460-statistics-1.js |
| statLine | 30736 | 17 | — | 0460-statistics-1.js |
| statR2 | 30755 | 10 | — | 0460-statistics-1.js |
| statModels | 30766 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30883 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30897 | 1 | — | 0460-statistics-1.js |
| notePut | 30898 | 1 | — | 0460-statistics-1.js |
| noteSum | 30899 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30900 | 21 | — | 0460-statistics-1.js |
| slipKey | 30949 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30951 | 155 | — | 0460-statistics-1.js |
| importDecode | 31121 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31138 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31159 | 7 | — | 0460-statistics-1.js |
| importParse | 31167 | 33 | — | 0460-statistics-1.js |
| importFailText | 31200 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31211 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31226 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31301 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31325 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31331 | 2 | — | 0460-statistics-1.js |
| noteWord | 31335 | 1 | — | 0460-statistics-1.js |
| noteUses | 31337 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31351 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32029 | 9 | — | 0460-statistics-1.js |
| DISTS | 32039 | 7 | — | 0460-statistics-1.js |
| distCheck | 32048 | 7 | — | 0460-statistics-1.js |
| distPdf | 32056 | 14 | — | 0460-statistics-1.js |
| distMoments | 32091 | 7 | — | 0470-statistics-2.js |
| distRange | 32098 | 8 | — | 0470-statistics-2.js |
| distExpr | 32112 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32129 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32172 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32200 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32216 | 8 | — | 0470-statistics-2.js |
| tickNum | 32224 | 1 | — | 0470-statistics-2.js |
| binStep | 32228 | 10 | — | 0470-statistics-2.js |
| statPoly | 32239 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32260 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32262 | 1 | — | 0470-statistics-2.js |
| statsNow | 32268 | 1 | — | 0470-statistics-2.js |
| statsWith | 32275 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32287 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32310 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32324 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33069 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33073 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33074 | 1 | — | 0470-statistics-2.js |
| unitKind | 33085 | 1 | — | 0470-statistics-2.js |
| convUnits | 33088 | 1 | — | 0470-statistics-2.js |
| unitShort | 33090 | 1 | — | 0470-statistics-2.js |
| unitName | 33092 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33094 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33095 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33097 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33099 | 4 | — | 0470-statistics-2.js |
| plainText | 33109 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33111 | 6 | — | 0470-statistics-2.js |
| currencySign | 33118 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33123 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33125 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33128 | 1 | — | 0470-statistics-2.js |
| unitParts | 33130 | 12 | — | 0470-statistics-2.js |
| unitFind | 33143 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33157 | 33 | — | 0470-statistics-2.js |
| openConverter | 33192 | 5 | — | 0470-statistics-2.js |
| convertPane | 33204 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33211 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33664 | 1 | — | 0480-tools-1.js |
| toolMatches | 33665 | 6 | — | 0480-tools-1.js |
| toolTexts | 33676 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33689 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33698 | 4 | — | 0480-tools-1.js |
| toolMoment | 33707 | 1 | — | 0480-tools-1.js |
| toolCopy | 33708 | 1 | — | 0480-tools-1.js |
| toolKeep | 33709 | 1 | — | 0480-tools-1.js |
| toolMemo | 33711 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33712 | 1 | — | 0480-tools-1.js |
| itApi | 33713 | 8 | — | 0480-tools-1.js |
| loadCAD | 33722 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33728 | 4 | — | 0480-tools-1.js |
| cadApi | 33732 | 12 | — | 0480-tools-1.js |
| openCAD | 33744 | 4 | — | 0480-tools-1.js |
| pickCad | 33750 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33775 | 8 | — | 0480-tools-1.js |
| cadArrived | 33783 | 26 | — | 0480-tools-1.js |
| loadAR | 33810 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33813 | 4 | — | 0480-tools-1.js |
| arApi | 33819 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33826 | 3 | — | 0480-tools-1.js |
| loadTech | 33832 | 4 | — | 0480-tools-1.js |
| jsonOf | 33836 | 1 | — | 0480-tools-1.js |
| techApi | 33837 | 23 | — | 0480-tools-1.js |
| openTech | 33860 | 3 | — | 0480-tools-1.js |
| openToolLine | 33864 | 1 | — | 0480-tools-1.js |
| itKindOf | 33869 | 15 | — | 0480-tools-1.js |
| itWork | 33884 | 4 | — | 0480-tools-1.js |
| itPreview | 33889 | 8 | — | 0480-tools-1.js |
| itCommit | 33898 | 11 | — | 0480-tools-1.js |
| updateItBand | 33912 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33928 | 3 | — | 0480-tools-1.js |
| useTool | 33931 | 11 | — | 0480-tools-1.js |
| toolRow | 33942 | 5 | — | 0480-tools-1.js |
| openTools | 33947 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34013 | 2 | — | 0480-tools-1.js |
| PV | 34016 | 23 | — | 0480-tools-1.js |
| PHYS | 34041 | 146 | — | 0480-tools-1.js |
| sigDigits | 34188 | 8 | — | 0480-tools-1.js |
| sigRound | 34198 | 13 | — | 0480-tools-1.js |
| unitShow | 34212 | 1 | — | 0480-tools-1.js |
| supNum | 34213 | 1 | — | 0480-tools-1.js |
| unitDim | 34216 | 8 | — | 0480-tools-1.js |
| closedExpr | 34227 | 1 | — | 0480-tools-1.js |
| physValue | 34228 | 16 | — | 0480-tools-1.js |
| physParse | 34245 | 6 | — | 0480-tools-1.js |
| physAsk | 34264 | 1 | — | 0480-tools-1.js |
| physGate | 34266 | 21 | — | 0480-tools-1.js |
| physSolve | 34287 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34339 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34536 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34537 | 1 | — | 0480-tools-1.js |
| prRng | 34540 | 5 | — | 0480-tools-1.js |
| prGcd | 34545 | 1 | — | 0480-tools-1.js |
| prQ | 34546 | 1 | — | 0480-tools-1.js |
| prQtext | 34547 | 1 | — | 0480-tools-1.js |
| prPoly | 34550 | 9 | — | 0480-tools-1.js |
| prMake | 34560 | 75 | — | 0480-tools-1.js |
| prSteps | 34636 | 1 | — | 0480-tools-1.js |
| prAsk | 34637 | 6 | — | 0480-tools-1.js |
| prAnswer | 34644 | 8 | — | 0480-tools-1.js |
| prParts | 34653 | 7 | — | 0480-tools-1.js |
| prJudge | 34661 | 23 | — | 0480-tools-1.js |
| prHint | 34685 | 11 | — | 0480-tools-1.js |
| prRedo | 34696 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34697 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34698 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34702 | 2 | — | 0480-tools-1.js |
| prIsIT | 34704 | 1 | — | 0480-tools-1.js |
| prSub | 34705 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34706 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34707 | 76 | — | 0480-tools-1.js |
| prAskIT | 34783 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34809 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34821 | 18 | — | 0480-tools-1.js |
| prHintIT | 34840 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34868 | 32 | — | 0480-tools-1.js |
| itGoName | 35016 | 6 | — | 0490-tools-2.js |
| itGo | 35022 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35027 | 23 | — | 0490-tools-2.js |
| openITIndex | 35050 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35064 | 13 | — | 0490-tools-2.js |
| prPrint | 35077 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35087 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35197 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35281 | 1 | — | 0490-tools-2.js |
| cardOf | 35290 | 1 | — | 0490-tools-2.js |
| levelName | 35291 | 1 | — | 0490-tools-2.js |
| openLearn | 35292 | 30 | — | 0490-tools-2.js |
| cardGraph | 35323 | 37 | — | 0490-tools-2.js |
| cardExample | 35364 | 18 | — | 0490-tools-2.js |
| cardSection | 35382 | 1 | — | 0490-tools-2.js |
| symLearned | 35399 | 1 | — | 0490-tools-2.js |
| symDictInto | 35400 | 25 | — | 0490-tools-2.js |
| symExample | 35429 | 7 | — | 0490-tools-2.js |
| symSlider | 35437 | 28 | — | 0490-tools-2.js |
| openSymCard | 35466 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35493 | 33 | — | 0490-tools-2.js |
| openCard | 35527 | 34 | — | 0490-tools-2.js |
| autoArgs | 35562 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35563 | 27 | — | 0490-tools-2.js |
| keyWhere | 35594 | 8 | — | 0490-tools-2.js |
| howShown | 35602 | 1 | — | 0490-tools-2.js |
| howGo | 35603 | 1 | — | 0490-tools-2.js |
| howRow | 35604 | 9 | — | 0490-tools-2.js |
| cardForLine | 35614 | 24 | — | 0490-tools-2.js |
| cardKeys | 35639 | 1 | — | 0490-tools-2.js |
| cardHow | 35644 | 7 | — | 0490-tools-2.js |
| lsE | 35652 | 1 | — | 0490-tools-2.js |
| lsS | 35653 | 1 | — | 0490-tools-2.js |
| ownText | 35655 | 1 | — | 0490-tools-2.js |
| lessonFill | 35666 | 10 | — | 0490-tools-2.js |
| prHow | 35678 | 1 | — | 0490-tools-2.js |
| unitSheet | 35681 | 10 | — | 0490-tools-2.js |
| newestLine | 35694 | 1 | — | 0490-tools-2.js |
| openToolId | 35695 | 1 | — | 0490-tools-2.js |
| open3dTry | 35696 | 7 | — | 0490-tools-2.js |
| needLine | 35703 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35704 | 36 | — | 0490-tools-2.js |
| openAppCard | 35740 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35759 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35764 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35772 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35784 | 8 | — | 0500-lists.js |
| openLists | 35792 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35816 | 2 | — | 0510-result-actions.js |
| copyActs | 35818 | 1 | — | 0510-result-actions.js |
| valueSheet | 35819 | 6 | — | 0510-result-actions.js |
| resultSheet | 35833 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35846 | 7 | — | 0510-result-actions.js |
| keepResult | 35860 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36035 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36243 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36286 | 1 | — | 0520-settings.js |
| updateChips | 36287 | 12 | — | 0520-settings.js |
| fitBar | 36307 | 6 | — | 0520-settings.js |
| fitEntry | 36332 | 27 | — | 0520-settings.js |
| fieldInSight | 36361 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36371 | 10 | — | 0520-settings.js |
| precisionOther | 36382 | 6 | — | 0520-settings.js |
| cycle | 36388 | 7 | — | 0520-settings.js |
| quickNow | 36399 | 1 | — | 0520-settings.js |
| quickSheet | 36400 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36422 | 6 | — | 0520-settings.js |
| saveSettings | 36433 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36451 | 5 | — | 0530-about.js |
| shareApp | 36457 | 6 | — | 0530-about.js |
| sendFeedback | 36465 | 9 | — | 0530-about.js |
| openAbout | 36474 | 51 | — | 0530-about.js |
| loadLicenses | 36526 | 10 | — | 0530-about.js |
| openLicenses | 36536 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36565 | 1 | — | 0540-pro.js |
| proPrompt | 36571 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36608 | 5 | — | 0540-pro.js |
| openTerms | 36616 | 1 | — | 0540-pro.js |
| cautionLine | 36622 | 4 | — | 0540-pro.js |
| joinSentences | 36627 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36632 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36644 | 1 | — | 0540-pro.js |
| PRO_LINE | 36646 | 24 | — | 0540-pro.js |
| PRO_INFO | 36671 | 32 | — | 0540-pro.js |
| proFeatures | 36707 | 7 | — | 0540-pro.js |
| proIco | 36737 | 6 | — | 0540-pro.js |
| freeFeatures | 36744 | 6 | — | 0540-pro.js |
| openPro | 36750 | 7 | — | 0540-pro.js |
| proStrip | 36761 | 18 | — | 0540-pro.js |
| fillPro | 36779 | 78 | — | 0540-pro.js |
| buyPro | 36857 | 4 | — | 0540-pro.js |
| restorePro | 36861 | 5 | — | 0540-pro.js |
| proChanged | 36867 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36883 | 30 | — | 0550-export.js |
| plainNumber | 36918 | 4 | — | 0550-export.js |
| clearHistImport | 36930 | 4 | histImport | 0550-export.js |
| importHistory | 36934 | 6 | histImport | 0550-export.js |
| csvContext | 36955 | 6 | — | 0550-export.js |
| readContext | 36961 | 13 | — | 0550-export.js |
| mapSnapshot | 36974 | 1 | — | 0550-export.js |
| fitFormOk | 36979 | 1 | — | 0550-export.js |
| histArith | 36980 | 1 | — | 0550-export.js |
| histValueOk | 36981 | 1 | — | 0550-export.js |
| saysExact | 36984 | 1 | — | 0550-export.js |
| keptValueOk | 36985 | 1 | — | 0550-export.js |
| histDec | 36993 | 1 | — | 0550-export.js |
| histKindCell | 37001 | 1 | — | 0550-export.js |
| histValueCell | 37009 | 1 | — | 0550-export.js |
| histSolFits | 37012 | 9 | — | 0550-export.js |
| histValueFits | 37024 | 21 | — | 0550-export.js |
| histToolFromFile | 37049 | 15 | — | 0550-export.js |
| exprForm | 37068 | 1 | — | 0550-export.js |
| histKeyExpr | 37069 | 1 | — | 0550-export.js |
| histFromComma | 37071 | 7 | — | 0550-export.js |
| histFromFile | 37082 | 6 | — | 0550-export.js |
| histExprFromFile | 37091 | 4 | — | 0550-export.js |
| histMinute | 37097 | 1 | — | 0550-export.js |
| histFileSame | 37110 | 23 | — | 0550-export.js |
| histAnswerKey | 37136 | 6 | — | 0550-export.js |
| histSameLine | 37145 | 2 | — | 0550-export.js |
| renumberRead | 37151 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37166 | 6 | — | 0550-export.js |
| parseHistoryFile | 37173 | 94 | — | 0550-export.js |
| histCsvKey | 37292 | 1 | — | 0550-export.js |
| readHistoryFile | 37301 | 85 | histPinned | 0550-export.js |
| historyFileText | 37390 | 1 | — | 0550-export.js |
| exportHistory | 37393 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37424 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37429 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37437 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37447 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37453 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37462 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37480 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37510 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37533 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37540 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37577 | 7 | — | 0570-back-pause.js |
| resetKeys | 37588 | 5 | — | 0570-back-pause.js |
| resetSheet | 37593 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37618 | 12 | — | 0570-back-pause.js |
| undoReady | 37632 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37636 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37638 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37641 | 7 | — | 0570-back-pause.js |
| resetAll | 37648 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37678 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37687 | 23 | — | 0570-back-pause.js |
| defsOf | 37710 | 1 | — | 0570-back-pause.js |
| namesGone | 37712 | 10 | — | 0570-back-pause.js |
| putBackLater | 37725 | 7 | — | 0570-back-pause.js |
| lostSheet | 37734 | 10 | — | 0570-back-pause.js |
| resetUndo | 37744 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37805 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37814 | 4 | — | 0570-back-pause.js |
| plainObj | 37818 | 1 | — | 0570-back-pause.js |
| keptInner | 37820 | 1 | — | 0570-back-pause.js |
| nameOk | 37822 | 1 | — | 0570-back-pause.js |
| textOk | 37823 | 1 | — | 0570-back-pause.js |
| defVarOk | 37824 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37825 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37828 | 2 | — | 0570-back-pause.js |
| backupValue | 37831 | 57 | — | 0570-back-pause.js |
| backupCheck | 37891 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37940 | 4 | — | 0570-back-pause.js |
| utf8Size | 37965 | 10 | — | 0570-back-pause.js |
| megabytes | 37975 | 1 | — | 0570-back-pause.js |
| groupedInt | 37976 | 1 | — | 0570-back-pause.js |
| backupOver | 37978 | 35 | — | 0570-back-pause.js |
| backupData | 38014 | 24 | — | 0570-back-pause.js |
| backupExport | 38038 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38075 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38089 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38107 | 13 | — | 0570-back-pause.js |
| backupArrived | 38121 | 7 | — | 0570-back-pause.js |
| backupSheet | 38129 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38159 | 1 | — | 0570-back-pause.js |
| defineEach | 38161 | 13 | — | 0570-back-pause.js |
| backupApply | 38174 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38225 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38226 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38259 | 3 | — | 0580-boot.js |
| activeSkin | 38262 | 1 | — | 0580-boot.js |
| skinFace | 38264 | 6 | — | 0580-boot.js |
| openSettingAt | 38271 | 8 | — | 0580-boot.js |
| openThemes | 38280 | 5 | — | 0580-boot.js |
| closeSkinTip | 38290 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38291 | 21 | skinTip | 0580-boot.js |
| tellBars | 38315 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38325 | 7 | — | 0580-boot.js |
| addKeyHint | 38333 | 4 | — | 0580-boot.js |
| syncKeyHints | 38337 | 6 | — | 0580-boot.js |
| fitKeyHints | 38345 | 13 | — | 0580-boot.js |
| applyTheme | 38359 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38390 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38415 | 19 | — | 0580-boot.js |
| chooseLanguage | 38437 | 5 | — | 0580-boot.js |
| langAutoLabel | 38443 | 5 | — | 0580-boot.js |
| langAutoNote | 38448 | 1 | — | 0580-boot.js |
| setLanguage | 38449 | 25 | — | 0580-boot.js |
| boot | 38498 | 29 | — | 0580-boot.js |
| startupMark | 38532 | 8 | — | 0580-boot.js |
| startEngine | 38540 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
