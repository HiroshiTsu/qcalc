# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,531、ページの関数の一番上の関数 1,750、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24275 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32301 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31328 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25691 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5502 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24019 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33183 | 246 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29144 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27133 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14377 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35969 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17727 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26346 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23104 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9386 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34273 | 189 | tools | 0480-tools-1.js |
| build3d | 20412 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22097 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21182 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17950 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22896 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11807 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30928 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27502 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17206 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34012 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17470 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18514 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4939 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15080 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11976 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29381 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11128 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27683 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8502 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27796 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31201 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 56 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13118 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38158 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5431 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5431 | 3 | 2 | commit, commitWork |
| skinTip | 38223 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5431 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12465 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13118 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36861 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28570 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36375 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5431 | 2 | 1 | commitWork |
| flashTimer | 5795 | 2 | 1 | flashRecorded |
| iRad | 15486 | 2 | 1 | computeCurveSolid |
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
| treeProblem | 3577 | 17 | — | 0090-elements-2.js |
| isOpen | 3595 | 1 | — | 0090-elements-2.js |
| updateMathView | 3599 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3632 | 9 | — | 0090-elements-2.js |
| mathMarks | 3644 | 9 | — | 0090-elements-2.js |
| naturalSource | 3657 | 8 | — | 0090-elements-2.js |
| revealAt | 3665 | 10 | — | 0090-elements-2.js |
| revealIn | 3676 | 5 | — | 0090-elements-2.js |
| inputNotes | 3726 | 70 | — | 0090-elements-2.js |
| withNotes | 3798 | 10 | — | 0090-elements-2.js |
| previewFor | 3810 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3835 | 9 | — | 0090-elements-2.js |
| previewRefs | 3847 | 9 | — | 0090-elements-2.js |
| runPreview | 3856 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3893 | 16 | — | 0090-elements-2.js |
| resultOf | 3911 | 1 | — | 0090-elements-2.js |
| shownText | 3912 | 6 | — | 0090-elements-2.js |
| displayResult | 3918 | 6 | — | 0090-elements-2.js |
| copyResultText | 3926 | 5 | — | 0090-elements-2.js |
| latexOf | 3934 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3968 | 20 | — | 0090-elements-2.js |
| ungroupText | 3990 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3996 | 4 | — | 0090-elements-2.js |
| resultText | 4000 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4011 | 40 | — | 0090-elements-2.js |
| supText | 4064 | 1 | — | 0090-elements-2.js |
| topApprox | 4066 | 13 | — | 0090-elements-2.js |
| resultLines | 4080 | 7 | — | 0090-elements-2.js |
| hasUnits | 4088 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4094 | 7 | — | 0090-elements-2.js |
| numberNodes | 4104 | 41 | — | 0090-elements-2.js |
| plainInto | 4146 | 14 | — | 0090-elements-2.js |
| groupText | 4166 | 14 | — | 0090-elements-2.js |
| mathWords | 4184 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4248 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4279 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4316 | 7 | — | 0090-elements-2.js |
| showResult | 4323 | 20 | — | 0090-elements-2.js |
| showReply | 4343 | 1 | — | 0090-elements-2.js |
| fitLines | 4346 | 33 | — | 0090-elements-2.js |
| isMathWord | 4382 | 1 | — | 0090-elements-2.js |
| mathResult | 4385 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4596 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4597 | 6 | — | 0090-elements-2.js |
| argName | 4683 | 8 | — | 0090-elements-2.js |
| argNames | 4691 | 1 | — | 0090-elements-2.js |
| kindText | 4692 | 7 | — | 0090-elements-2.js |
| localMessage | 4701 | 16 | — | 0090-elements-2.js |
| sayable | 4725 | 1 | — | 0090-elements-2.js |
| POLE | 4726 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4727 | 1 | — | 0090-elements-2.js |
| typedCall | 4729 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4733 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4744 | 1 | — | 0100-giac-1.js |
| casKind | 4748 | 4 | — | 0100-giac-1.js |
| lateReply | 4752 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4754 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4767 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4768 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4778 | 7 | — | 0100-giac-1.js |
| casHint | 4786 | 13 | — | 0100-giac-1.js |
| casLoad | 4802 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4806 | 9 | — | 0100-giac-1.js |
| casFailText | 4817 | 1 | — | 0100-giac-1.js |
| casPlain | 4824 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4825 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4830 | 6 | — | 0100-giac-1.js |
| casChecks | 4839 | 1 | — | 0100-giac-1.js |
| casSame | 4840 | 1 | — | 0100-giac-1.js |
| casClose | 4840 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4841 | 1 | — | 0100-giac-1.js |
| casCheck | 4841 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4848 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4878 | 21 | — | 0100-giac-1.js |
| casAngled | 4904 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4910 | 16 | — | 0100-giac-1.js |
| casSigned | 4929 | 9 | — | 0100-giac-1.js |
| casTry | 4939 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5087 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5110 | 64 | — | 0100-giac-1.js |
| whyNone | 5175 | 6 | — | 0100-giac-1.js |
| topArgs | 5182 | 10 | — | 0100-giac-1.js |
| orderNote | 5194 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5197 | 1 | — | 0100-giac-1.js |
| engineForm | 5198 | 1 | — | 0100-giac-1.js |
| exactAgain | 5209 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5220 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5258 | 15 | — | 0100-giac-1.js |
| quantityName | 5273 | 1 | — | 0100-giac-1.js |
| dimText | 5275 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5287 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5292 | 25 | — | 0100-giac-1.js |
| showPreview | 5325 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5337 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5338 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5339 | 36 | — | 0100-giac-1.js |
| inchHint | 5378 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5389 | 1 | — | 0100-giac-1.js |
| symbolNote | 5392 | 21 | — | 0100-giac-1.js |
| inchNote | 5413 | 10 | — | 0100-giac-1.js |
| cutMessage | 5424 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5446 | 1 | — | 0100-giac-1.js |
| fieldStep | 5447 | 1 | — | 0100-giac-1.js |
| later | 5448 | 1 | — | 0100-giac-1.js |
| waits | 5449 | 1 | — | 0100-giac-1.js |
| commit | 5470 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5489 | 7 | — | 0100-giac-1.js |
| exactCame | 5499 | 3 | — | 0100-giac-1.js |
| commitWork | 5502 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5787 | 1 | — | 0100-giac-1.js |
| keptStale | 5788 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5792 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5796 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5806 | 12 | — | 0100-giac-1.js |
| keepLine | 5818 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5859 | 20 | — | 0100-giac-1.js |
| releaseKept | 5881 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5913 | 1 | — | 0100-giac-1.js |
| keptCut | 5920 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5971 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5996 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6024 | 16 | — | 0100-giac-1.js |
| definitionMade | 6040 | 26 | — | 0100-giac-1.js |
| setInput | 6066 | 12 | — | 0100-giac-1.js |
| hasAns | 6084 | 1 | — | 0110-giac-2.js |
| ansResolved | 6085 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6106 | 7 | — | 0110-giac-2.js |
| announce | 6138 | 7 | — | 0110-giac-2.js |
| formBoxes | 6171 | 1 | — | 0110-giac-2.js |
| cfRow | 6173 | 1 | — | 0110-giac-2.js |
| cfCol | 6174 | 1 | — | 0110-giac-2.js |
| cfOp | 6175 | 1 | — | 0110-giac-2.js |
| cfBig | 6176 | 1 | — | 0110-giac-2.js |
| cfT | 6177 | 1 | — | 0110-giac-2.js |
| cfLbl | 6178 | 1 | — | 0110-giac-2.js |
| textWidth | 6278 | 1 | — | 0110-giac-2.js |
| cfTeX | 6280 | 1 | — | 0110-giac-2.js |
| renderTeX | 6281 | 4 | — | 0110-giac-2.js |
| scanBox | 6289 | 11 | — | 0110-giac-2.js |
| boxText | 6301 | 5 | — | 0110-giac-2.js |
| asUnknown | 6309 | 5 | — | 0110-giac-2.js |
| formUnknown | 6317 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6319 | 9 | — | 0110-giac-2.js |
| formVar | 6329 | 5 | — | 0110-giac-2.js |
| formValue | 6334 | 10 | — | 0110-giac-2.js |
| eqNames | 6345 | 4 | — | 0110-giac-2.js |
| countEq | 6349 | 1 | — | 0110-giac-2.js |
| formProblems | 6351 | 36 | — | 0110-giac-2.js |
| formMissing | 6388 | 9 | — | 0110-giac-2.js |
| openForm | 6398 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6521 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6583 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6607 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6657 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6661 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6696 | 7 | — | 0110-giac-2.js |
| showCellPos | 6703 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6708 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6737 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6747 | 1 | — | 0110-giac-2.js |
| buildEquations | 6748 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6782 | 2 | — | 0110-giac-2.js |
| removeEquation | 6784 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6795 | 6 | — | 0110-giac-2.js |
| eqSide | 6802 | 5 | — | 0110-giac-2.js |
| solveExpr | 6807 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6821 | 4 | — | 0110-giac-2.js |
| closeForm | 6825 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6837 | 4 | — | 0110-giac-2.js |
| focusBox | 6844 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6853 | 11 | — | 0110-giac-2.js |
| formEnter | 6867 | 17 | — | 0110-giac-2.js |
| formChanged | 6884 | 68 | — | 0110-giac-2.js |
| revealResult | 6956 | 14 | — | 0110-giac-2.js |
| formInsert | 6971 | 17 | — | 0110-giac-2.js |
| formCalculate | 6988 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7021 | 8 | — | 0110-giac-2.js |
| formRestore | 7029 | 8 | — | 0110-giac-2.js |
| formRemember | 7038 | 19 | — | 0110-giac-2.js |
| keepDraft | 7060 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7065 | 5 | — | 0110-giac-2.js |
| formStep | 7071 | 14 | — | 0110-giac-2.js |
| formClear | 7085 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7096 | 23 | — | 0110-giac-2.js |
| matrixCells | 7120 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7130 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7143 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7160 | 11 | — | 0110-giac-2.js |
| pasteValue | 7173 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7181 | 10 | — | 0110-giac-2.js |
| pastedValues | 7192 | 12 | — | 0110-giac-2.js |
| pasteText | 7206 | 6 | — | 0110-giac-2.js |
| clipApi | 7215 | 1 | — | 0110-giac-2.js |
| clipShow | 7218 | 4 | — | 0110-giac-2.js |
| clipLook | 7222 | 8 | — | 0110-giac-2.js |
| clipPaste | 7230 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7243 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7310 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7319 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7348 | 27 | — | 0110-giac-2.js |
| parseBlock | 7375 | 17 | — | 0110-giac-2.js |
| formPaste | 7392 | 42 | — | 0110-giac-2.js |
| splitTop | 7436 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7447 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7490 | 9 | — | 0110-giac-2.js |
| hasX | 7505 | 1 | — | 0110-giac-2.js |
| r6 | 7506 | 1 | — | 0110-giac-2.js |
| eqVars | 7507 | 4 | — | 0110-giac-2.js |
| formGraphable | 7511 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7531 | 12 | — | 0110-giac-2.js |
| around | 7543 | 1 | — | 0110-giac-2.js |
| pairText | 7544 | 1 | — | 0110-giac-2.js |
| formGraph | 7545 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7629 | 11 | — | 0120-giac-3.js |
| plotSystem | 7641 | 15 | — | 0120-giac-3.js |
| matrixRows | 7667 | 15 | — | 0120-giac-3.js |
| graphRoute | 7682 | 39 | — | 0120-giac-3.js |
| graphOf | 7721 | 23 | — | 0120-giac-3.js |
| graphLabel | 7745 | 2 | — | 0120-giac-3.js |
| plottable | 7752 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7761 | 1 | — | 0120-giac-3.js |
| beforeClose | 7763 | 4 | — | 0120-giac-3.js |
| selectBox | 7769 | 17 | — | 0120-giac-3.js |
| firstPart | 7788 | 1 | — | 0120-giac-3.js |
| referenceParts | 7802 | 1 | — | 0120-giac-3.js |
| referenceText | 7803 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7804 | 1 | — | 0120-giac-3.js |
| lineRefs | 7806 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7807 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7834 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7856 | 1 | — | 0120-giac-3.js |
| refsPut | 7858 | 22 | — | 0120-giac-3.js |
| putAns | 7884 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7895 | 1 | — | 0120-giac-3.js |
| isOwnName | 7906 | 1 | — | 0120-giac-3.js |
| ansApart | 7907 | 1 | — | 0120-giac-3.js |
| ansFixed | 7908 | 12 | — | 0120-giac-3.js |
| ansNot | 7920 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7934 | 1 | — | 0120-giac-3.js |
| hasConstant | 7967 | 4 | — | 0120-giac-3.js |
| rowValue | 7972 | 9 | — | 0120-giac-3.js |
| insertText | 7985 | 1 | — | 0120-giac-3.js |
| wrapValue | 7986 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7989 | 7 | — | 0120-giac-3.js |
| roundHowText | 7997 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8003 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8009 | 1 | — | 0120-giac-3.js |
| sureZeros | 8014 | 5 | — | 0120-giac-3.js |
| farFrom | 8020 | 8 | — | 0120-giac-3.js |
| halfUlp | 8029 | 1 | — | 0120-giac-3.js |
| keptValue | 8037 | 10 | — | 0120-giac-3.js |
| applyUnc | 8049 | 1 | — | 0120-giac-3.js |
| settlePM | 8054 | 1 | — | 0120-giac-3.js |
| settleUnc | 8059 | 23 | — | 0120-giac-3.js |
| pmRight | 8099 | 1 | — | 0120-giac-3.js |
| lossKind | 8100 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8115 | 1 | — | 0120-giac-3.js |
| lossFound | 8119 | 18 | — | 0120-giac-3.js |
| settleLoss | 8139 | 35 | — | 0120-giac-3.js |
| lossPreview | 8176 | 6 | — | 0120-giac-3.js |
| decParts | 8184 | 1 | — | 0120-giac-3.js |
| sigDigits | 8186 | 1 | — | 0120-giac-3.js |
| roundSig | 8188 | 1 | — | 0120-giac-3.js |
| decAgree | 8190 | 1 | — | 0120-giac-3.js |
| curPrecision | 8192 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8196 | 1 | — | 0120-giac-3.js |
| ansBack | 8212 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8230 | 1 | — | 0120-giac-3.js |
| bigGet | 8236 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8239 | 1 | — | 0120-giac-3.js |
| bigTried | 8240 | 1 | — | 0120-giac-3.js |
| hpGet | 8241 | 1 | — | 0120-giac-3.js |
| selUnc | 8245 | 5 | — | 0120-giac-3.js |
| lineUsable | 8251 | 1 | — | 0120-giac-3.js |
| refApprox | 8253 | 7 | — | 0120-giac-3.js |
| refineRefs | 8264 | 36 | — | 0120-giac-3.js |
| askExact | 8306 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8314 | 10 | — | 0120-giac-3.js |
| knowSure | 8326 | 26 | — | 0120-giac-3.js |
| sureRefs | 8353 | 6 | — | 0120-giac-3.js |
| lineAgain | 8364 | 1 | — | 0120-giac-3.js |
| ungrouped | 8365 | 1 | — | 0120-giac-3.js |
| bigExact | 8366 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8407 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8419 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8425 | 4 | — | 0120-giac-3.js |
| insertResult | 8430 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8469 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8478 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8480 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8486 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8487 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8495 | 1 | — | 0120-giac-3.js |
| renderHistory | 8503 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8542 | 4 | — | 0120-giac-3.js |
| drawOlder | 8546 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8561 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8565 | 12 | — | 0120-giac-3.js |
| historyItem | 8578 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8641 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8667 | 16 | — | 0120-giac-3.js |
| oneItems | 8690 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8691 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8692 | 11 | — | 0120-giac-3.js |
| oneLines | 8703 | 14 | — | 0120-giac-3.js |
| edgeFade | 8719 | 6 | — | 0120-giac-3.js |
| fadeSel | 8729 | 1 | — | 0120-giac-3.js |
| fadesIn | 8730 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8743 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8755 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8786 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8838 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8839 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8847 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8882 | 1 | — | 0120-giac-3.js |
| historyMenu | 8883 | 93 | — | 0120-giac-3.js |
| functionOfX | 8979 | 8 | — | 0120-giac-3.js |
| outerParens | 8988 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9007 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9066 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9076 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9086 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9099 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9104 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9116 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9118 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9131 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9134 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9154 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9160 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9161 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9168 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9198 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9199 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9203 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9221 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9339 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9386 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9577 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9639 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9674 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9695 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10809 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10823 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10826 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10832 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10833 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10850 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10854 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10855 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10867 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10877 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10939 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10979 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11112 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11154 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11161 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11162 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11174 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11175 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11176 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11177 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11183 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11209 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11220 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11234 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11302 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11344 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11353 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11362 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11371 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11381 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11397 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11405 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11411 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11427 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11432 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11444 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11445 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11447 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11450 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11456 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11469 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11470 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11472 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11479 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11497 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11508 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11513 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11527 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11543 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11550 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11558 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11559 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11608 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11610 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11657 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11675 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11683 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11704 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11705 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11718 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11734 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11768 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11782 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11789 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11790 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11802 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11807 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11968 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11978 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11996 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12005 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12026 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12032 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12053 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12059 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12069 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12084 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12116 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12121 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12160 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12190 | 4 | — | 0150-a-line-of-the.js |
| layers | 12194 | 17 | — | 0150-a-line-of-the.js |
| panel | 12213 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12258 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12333 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12341 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12358 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12409 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12439 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12466 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12471 | 14 | — | 0160-examples.js |
| runStarter | 12485 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12495 | 1 | — | 0160-examples.js |
| useExample | 12637 | 4 | — | 0160-examples.js |
| openExamples | 12641 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12677 | 8 | — | 0170-catalogs.js |
| readCatalog | 12685 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12739 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12747 | 7 | — | 0170-catalogs.js |
| catName | 12795 | 1 | — | 0170-catalogs.js |
| openCatalog | 12957 | 68 | — | 0170-catalogs.js |
| localName | 13030 | 8 | — | 0170-catalogs.js |
| catalogRow | 13038 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13078 | 6 | — | 0170-catalogs.js |
| argSep | 13086 | 1 | — | 0170-catalogs.js |
| syntaxText | 13087 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13098 | 4 | — | 0170-catalogs.js |
| useItem | 13102 | 5 | — | 0170-catalogs.js |
| unitText | 13145 | 5 | — | 0170-catalogs.js |
| loadSugData | 13150 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13157 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13185 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13201 | 15 | — | 0170-catalogs.js |
| unitsIn | 13218 | 14 | — | 0170-catalogs.js |
| unitNote | 13232 | 1 | — | 0170-catalogs.js |
| conversionChips | 13271 | 13 | — | 0170-catalogs.js |
| nameChips | 13286 | 40 | — | 0170-catalogs.js |
| unitCategory | 13327 | 4 | — | 0170-catalogs.js |
| showSuggest | 13331 | 11 | — | 0170-catalogs.js |
| applySuggest | 13343 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13370 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13412 | 62 | — | 0170-catalogs.js |
| argContext | 13480 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13498 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13535 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13567 | 1 | — | 0180-plot.js |
| topParts | 13569 | 12 | — | 0180-plot.js |
| topEquals | 13582 | 9 | — | 0180-plot.js |
| polarText | 13592 | 1 | — | 0180-plot.js |
| lineItems | 13594 | 28 | — | 0180-plot.js |
| equal2dKey | 13626 | 1 | — | 0180-plot.js |
| equal2dFor | 13627 | 9 | — | 0180-plot.js |
| plotItems | 13636 | 7 | — | 0180-plot.js |
| itemDefines | 13646 | 1 | — | 0180-plot.js |
| boxKind | 13661 | 1 | — | 0180-plot.js |
| tRange | 13663 | 1 | — | 0180-plot.js |
| sampleCurve | 13665 | 28 | — | 0180-plot.js |
| marchCells | 13695 | 48 | — | 0180-plot.js |
| gridAxis | 13743 | 1 | — | 0180-plot.js |
| computeImplicit | 13745 | 50 | — | 0180-plot.js |
| implicitWindow | 13796 | 8 | — | 0180-plot.js |
| shownExpr | 13807 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13819 | 1 | — | 0190-sliders.js |
| fkLetters | 13822 | 4 | — | 0190-sliders.js |
| sliderLetters | 13826 | 10 | — | 0190-sliders.js |
| withSliders | 13837 | 4 | — | 0190-sliders.js |
| sliderOf | 13844 | 9 | — | 0190-sliders.js |
| sliderSet | 13853 | 5 | — | 0190-sliders.js |
| sliderValues | 13858 | 5 | — | 0190-sliders.js |
| sliderShown | 13863 | 1 | — | 0190-sliders.js |
| sliderBox | 13866 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13994 | 22 | — | 0190-sliders.js |
| sliderGif | 14018 | 39 | — | 0190-sliders.js |
| frameWithBand | 14058 | 12 | — | 0190-sliders.js |
| closedCurve | 14072 | 6 | — | 0190-sliders.js |
| selfCrossings | 14084 | 35 | — | 0190-sliders.js |
| crossesItself | 14119 | 40 | — | 0190-sliders.js |
| polarCover | 14168 | 42 | — | 0190-sliders.js |
| overlapShare | 14210 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14250 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14281 | 1 | — | 0190-sliders.js |
| curveValue | 14282 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14303 | 23 | — | 0190-sliders.js |
| computeCurves | 14326 | 12 | — | 0190-sliders.js |
| curvesBox | 14339 | 8 | — | 0190-sliders.js |
| drawCurves | 14347 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14367 | 10 | — | 0190-sliders.js |
| openPlot | 14377 | 212 | — | 0190-sliders.js |
| openPlotWith | 14597 | 30 | — | 0190-sliders.js |
| askEngine | 14632 | 4 | — | 0190-sliders.js |
| askNumber | 14641 | 4 | — | 0190-sliders.js |
| askText | 14647 | 1 | — | 0190-sliders.js |
| withoutC | 14651 | 8 | — | 0190-sliders.js |
| applyPending | 14660 | 45 | — | 0190-sliders.js |
| compute | 14705 | 98 | — | 0190-sliders.js |
| autoView | 14803 | 50 | — | 0190-sliders.js |
| ctlRoom | 14854 | 4 | — | 0190-sliders.js |
| withoutRoom | 14859 | 5 | — | 0190-sliders.js |
| gifRoom | 14865 | 5 | — | 0190-sliders.js |
| niceStep | 14870 | 6 | — | 0190-sliders.js |
| fmt | 14877 | 7 | — | 0190-sliders.js |
| gridValues | 14886 | 8 | — | 0190-sliders.js |
| viewOk | 14895 | 4 | — | 0190-sliders.js |
| draw | 14899 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15010 | 27 | — | 0190-sliders.js |
| shortValue | 15039 | 10 | — | 0190-sliders.js |
| zoom | 15049 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15080 | 134 | — | 0190-sliders.js |
| showPoint | 15214 | 22 | — | 0190-sliders.js |
| setItems | 15237 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15269 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15317 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15318 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15323 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15339 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15343 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15344 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15359 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15388 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15398 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15423 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15484 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15489 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15496 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15507 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15518 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15528 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15554 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15572 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15596 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15608 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15617 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15620 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15630 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15650 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15673 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15681 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15683 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15697 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15723 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15725 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15731 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15746 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15756 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15776 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15799 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15805 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15812 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15834 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15865 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15871 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15881 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15913 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15933 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15935 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15945 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15963 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15972 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15988 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16000 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16013 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16015 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16020 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16026 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16027 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16029 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16030 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16037 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16047 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16055 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16107 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16112 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16120 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16135 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16167 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16235 | 62 | — | 0230-area.js |
| syncAreaBox | 16298 | 8 | — | 0230-area.js |
| setAreaOpen | 16308 | 11 | — | 0230-area.js |
| revToggled | 16321 | 11 | — | 0230-area.js |
| revFailed | 16340 | 6 | — | 0230-area.js |
| revLit | 16346 | 1 | — | 0230-area.js |
| revTo3d | 16347 | 25 | — | 0230-area.js |
| revHint | 16374 | 13 | — | 0230-area.js |
| revReady | 16389 | 7 | — | 0230-area.js |
| buildShapes | 16400 | 27 | — | 0230-area.js |
| buildShapes2d | 16427 | 1 | — | 0230-area.js |
| drawShape2d | 16430 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16442 | 23 | — | 0230-area.js |
| areaG | 16465 | 1 | — | 0230-area.js |
| areaTyped | 16469 | 1 | — | 0230-area.js |
| areaPairChanged | 16470 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16542 | 16 | — | 0230-area.js |
| findCrossings | 16562 | 44 | — | 0230-area.js |
| crossingsOver | 16609 | 12 | — | 0230-area.js |
| niceNumber | 16623 | 14 | — | 0230-area.js |
| short | 16637 | 1 | — | 0230-area.js |
| splitRoots | 16639 | 8 | — | 0230-area.js |
| computeArea | 16650 | 11 | — | 0230-area.js |
| areaNotDrawn | 16662 | 10 | — | 0230-area.js |
| areaKey | 16673 | 4 | — | 0230-area.js |
| showAreaMode | 16677 | 7 | — | 0230-area.js |
| setAreaMode | 16684 | 11 | — | 0230-area.js |
| revealArea | 16696 | 9 | — | 0230-area.js |
| computeAreaOnly | 16706 | 95 | — | 0230-area.js |
| seriesY | 16803 | 11 | — | 0230-area.js |
| drawArea | 16814 | 88 | — | 0230-area.js |
| fmtK | 16903 | 5 | — | 0230-area.js |
| revState | 16909 | 4 | — | 0230-area.js |
| revUndoable | 16913 | 12 | — | 0230-area.js |
| revRestore | 16925 | 7 | — | 0230-area.js |
| revOpen | 16933 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16952 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16953 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16955 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16960 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16972 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16975 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16988 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17003 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17052 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17059 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17066 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17077 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17100 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17121 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17135 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17145 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17149 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17204 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17206 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17352 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17379 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17470 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17616 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17648 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17661 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17677 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17678 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17680 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17692 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17705 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17712 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17716 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17727 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17933 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17950 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18116 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18134 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18137 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18161 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18181 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18188 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18213 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18226 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18292 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18405 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18440 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18453 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18483 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18505 | 1 | — | 0260-volume.js |
| shapeTo3d | 18507 | 7 | — | 0260-volume.js |
| buildVolume3d | 18514 | 143 | — | 0260-volume.js |
| volumeAuto | 18659 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18671 | 6 | — | 0260-volume.js |
| drawSphere | 18679 | 26 | — | 0260-volume.js |
| clearVolume | 18706 | 8 | — | 0260-volume.js |
| setVolumeShade | 18716 | 15 | — | 0260-volume.js |
| solidNow | 18739 | 7 | — | 0260-volume.js |
| showSolidValues | 18746 | 17 | — | 0260-volume.js |
| solidRefresh | 18764 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18769 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18776 | 30 | — | 0260-volume.js |
| volumeSetup | 18807 | 10 | — | 0260-volume.js |
| realRegion | 18827 | 10 | — | 0260-volume.js |
| findRealRegion | 18837 | 58 | — | 0260-volume.js |
| signChanges | 18896 | 9 | — | 0260-volume.js |
| polar | 18905 | 1 | — | 0260-volume.js |
| regionExpr | 18908 | 6 | — | 0260-volume.js |
| regionNumeric | 18916 | 10 | — | 0260-volume.js |
| regionDigits | 18927 | 1 | — | 0260-volume.js |
| regionExact | 18933 | 1 | — | 0260-volume.js |
| regionIntegral | 18936 | 8 | — | 0260-volume.js |
| aboutValue | 18945 | 1 | — | 0260-volume.js |
| computeVolume | 18948 | 32 | — | 0260-volume.js |
| encOffer | 18983 | 9 | — | 0260-volume.js |
| computeSurface | 18994 | 71 | — | 0260-volume.js |
| encD | 19088 | 1 | — | 0260-volume.js |
| encGrid | 19090 | 5 | — | 0260-volume.js |
| encParts | 19096 | 22 | — | 0260-volume.js |
| encEdge | 19120 | 14 | — | 0260-volume.js |
| nearSimples | 19135 | 12 | — | 0260-volume.js |
| nearSimple | 19147 | 1 | — | 0260-volume.js |
| shiftSq | 19149 | 1 | — | 0260-volume.js |
| encValues | 19151 | 1 | — | 0260-volume.js |
| encRound | 19153 | 39 | — | 0260-volume.js |
| encRect | 19194 | 33 | — | 0260-volume.js |
| encSum | 19229 | 28 | — | 0260-volume.js |
| encNumeric | 19259 | 6 | — | 0260-volume.js |
| encText | 19266 | 12 | — | 0260-volume.js |
| encExpr | 19280 | 13 | — | 0260-volume.js |
| encIntegral | 19295 | 20 | — | 0260-volume.js |
| encRegion | 19318 | 34 | — | 0260-volume.js |
| computeEnclosed | 19353 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19443 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19444 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19457 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19469 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19490 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19492 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19592 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19665 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19682 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19682 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19684 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19692 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19707 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19715 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19721 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19756 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19766 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19778 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19862 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19868 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19877 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19956 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19958 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19967 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19992 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20023 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20089 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20109 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20122 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20133 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20134 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20140 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20198 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20199 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20199 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20200 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20201 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20202 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20203 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20240 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20254 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20255 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20261 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20285 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20294 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20329 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20336 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20339 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20346 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20364 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20371 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20399 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20406 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20411 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20412 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20600 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20613 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20663 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20671 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20687 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20721 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20739 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20740 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20747 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20753 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20765 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20770 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20785 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20804 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20825 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20875 | 10 | — | 0290-3d-plot-1.js |
| labText | 20886 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20889 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20890 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20901 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20916 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20921 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20940 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20955 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20984 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20986 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20988 | 1 | — | 0290-3d-plot-1.js |
| digits | 20990 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21000 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21004 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21011 | 29 | — | 0290-3d-plot-1.js |
| digText | 21041 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21050 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21052 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21054 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21058 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21070 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21150 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21159 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21175 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21182 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21355 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21382 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21411 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21432 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21444 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21457 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21470 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21528 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21531 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21560 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21638 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21669 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21710 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21755 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21762 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21768 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21777 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21782 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21788 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21789 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21790 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21794 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21795 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21796 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21804 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21856 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21880 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21937 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21967 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22000 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22024 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22031 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22090 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22097 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22308 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22327 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22370 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22373 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22374 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22376 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22380 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22386 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22501 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22550 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22570 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22705 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22718 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22775 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22896 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23061 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23104 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23305 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23326 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23328 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23339 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23358 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23389 | 1 | — | 0310-3d-plot-3.js |
| pp | 23391 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23394 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23401 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23411 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23418 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23456 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23496 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23504 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23511 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23541 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23543 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23550 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23567 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23581 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23656 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23771 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23841 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23870 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23923 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23948 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24007 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24019 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24271 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24275 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25062 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25075 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25096 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25127 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25347 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25348 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25350 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25359 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25360 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25362 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25365 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25366 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25372 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25383 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25384 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25397 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25430 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25444 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25464 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25487 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25511 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25531 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25548 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25553 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25559 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25573 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25574 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25591 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25617 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25628 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25652 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25665 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25691 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26231 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26237 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26239 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26258 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26316 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26320 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26326 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26334 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26346 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26548 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26610 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26613 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26616 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26617 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26618 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26644 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26651 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26663 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26672 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26692 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26715 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26721 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26725 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26744 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26782 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26826 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26860 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26862 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26863 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26869 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26871 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26883 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26896 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26908 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26919 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26938 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26951 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26973 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26980 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26992 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 26997 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27042 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27070 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27085 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27133 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27353 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27378 | 14 | — | 0380-user-definitions.js |
| noteNames | 27393 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27412 | 8 | — | 0380-user-definitions.js |
| noArgument | 27421 | 1 | — | 0380-user-definitions.js |
| savedForm | 27423 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27428 | 30 | — | 0380-user-definitions.js |
| renameDef | 27462 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27473 | 5 | — | 0380-user-definitions.js |
| defsNow | 27479 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27485 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27501 | 1 | — | 0380-user-definitions.js |
| openDefs | 27502 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27657 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27665 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27684 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27712 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27722 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27723 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27732 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27743 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27753 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27797 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27818 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27830 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27843 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27856 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27857 | 28 | — | 0400-history-search-selection.js |
| selKey | 27890 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27891 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27915 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27940 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27948 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27977 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27985 | 12 | — | 0400-history-search-selection.js |
| selMore | 27997 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28070 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28075 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28087 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28088 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28104 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28113 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28143 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28157 | 7 | — | 0410-memory-keys.js |
| showMemory | 28164 | 10 | — | 0410-memory-keys.js |
| memOp | 28180 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28199 | 1 | — | 0410-memory-keys.js |
| memRecall | 28208 | 3 | — | 0410-memory-keys.js |
| memAdd | 28213 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28282 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28299 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28304 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28321 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28331 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28337 | 5 | — | 0420-what-is-new.js |
| closeNews | 28344 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28345 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28401 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28424 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28425 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28428 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28439 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28441 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28470 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28480 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28485 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28494 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28544 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28546 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28562 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28571 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28580 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28598 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28620 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28638 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28647 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28664 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28667 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28673 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28682 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28692 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28703 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28728 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28732 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28739 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28760 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28761 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28775 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28781 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28787 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28802 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28906 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28913 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28941 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28947 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28956 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28963 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28970 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28972 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28978 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28983 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28988 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28989 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28990 | 7 | — | 0440-everyday-calculations.js |
| numBox | 28999 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29004 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29015 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29022 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29046 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29049 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29066 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29097 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29104 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29107 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29110 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29114 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29125 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29144 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29366 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29384 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29386 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29394 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29397 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29406 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29413 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29420 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29448 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29449 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29453 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29465 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29479 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29541 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29574 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29662 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29675 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29712 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29714 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29716 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29719 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29726 | 1 | — | 0440-everyday-calculations.js |
| grown | 29729 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29731 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29810 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29812 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29851 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29858 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29860 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29861 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29863 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29863 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29865 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29867 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29870 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29874 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29874 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29876 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29877 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29878 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29882 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29900 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29904 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29963 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29973 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29983 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30081 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30155 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30204 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30281 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30325 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30335 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30394 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30403 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30423 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30424 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30425 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30427 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30431 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30477 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30492 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30496 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30502 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30508 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30555 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30571 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30573 | 5 | — | 0460-statistics-1.js |
| statNum | 30579 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30594 | 5 | — | 0460-statistics-1.js |
| statVal | 30603 | 4 | — | 0460-statistics-1.js |
| statPlain | 30615 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30626 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30638 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30650 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30663 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30670 | 4 | — | 0460-statistics-1.js |
| statMedian | 30680 | 1 | — | 0460-statistics-1.js |
| statSum | 30684 | 5 | — | 0460-statistics-1.js |
| statOne | 30690 | 17 | — | 0460-statistics-1.js |
| allSame | 30710 | 1 | — | 0460-statistics-1.js |
| statLine | 30713 | 17 | — | 0460-statistics-1.js |
| statR2 | 30732 | 10 | — | 0460-statistics-1.js |
| statModels | 30743 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30860 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30874 | 1 | — | 0460-statistics-1.js |
| notePut | 30875 | 1 | — | 0460-statistics-1.js |
| noteSum | 30876 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30877 | 21 | — | 0460-statistics-1.js |
| slipKey | 30926 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30928 | 155 | — | 0460-statistics-1.js |
| importDecode | 31098 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31115 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31136 | 7 | — | 0460-statistics-1.js |
| importParse | 31144 | 33 | — | 0460-statistics-1.js |
| importFailText | 31177 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31188 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31203 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31278 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31302 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31308 | 2 | — | 0460-statistics-1.js |
| noteWord | 31312 | 1 | — | 0460-statistics-1.js |
| noteUses | 31314 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31328 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32006 | 9 | — | 0460-statistics-1.js |
| DISTS | 32016 | 7 | — | 0460-statistics-1.js |
| distCheck | 32025 | 7 | — | 0460-statistics-1.js |
| distPdf | 32033 | 14 | — | 0460-statistics-1.js |
| distMoments | 32068 | 7 | — | 0470-statistics-2.js |
| distRange | 32075 | 8 | — | 0470-statistics-2.js |
| distExpr | 32089 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32106 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32149 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32177 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32193 | 8 | — | 0470-statistics-2.js |
| tickNum | 32201 | 1 | — | 0470-statistics-2.js |
| binStep | 32205 | 10 | — | 0470-statistics-2.js |
| statPoly | 32216 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32237 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32239 | 1 | — | 0470-statistics-2.js |
| statsNow | 32245 | 1 | — | 0470-statistics-2.js |
| statsWith | 32252 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32264 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32287 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32301 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33046 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33050 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33051 | 1 | — | 0470-statistics-2.js |
| unitKind | 33062 | 1 | — | 0470-statistics-2.js |
| convUnits | 33065 | 1 | — | 0470-statistics-2.js |
| unitShort | 33067 | 1 | — | 0470-statistics-2.js |
| unitName | 33069 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33071 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33072 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33074 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33076 | 4 | — | 0470-statistics-2.js |
| plainText | 33086 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33088 | 6 | — | 0470-statistics-2.js |
| currencySign | 33095 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33100 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33102 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33105 | 1 | — | 0470-statistics-2.js |
| unitParts | 33107 | 12 | — | 0470-statistics-2.js |
| unitFind | 33120 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33134 | 33 | — | 0470-statistics-2.js |
| openConverter | 33169 | 5 | — | 0470-statistics-2.js |
| convertPane | 33176 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33183 | 246 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33635 | 1 | — | 0480-tools-1.js |
| toolMatches | 33636 | 6 | — | 0480-tools-1.js |
| toolTexts | 33647 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33660 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33669 | 4 | — | 0480-tools-1.js |
| toolMoment | 33678 | 1 | — | 0480-tools-1.js |
| toolCopy | 33679 | 1 | — | 0480-tools-1.js |
| toolKeep | 33680 | 1 | — | 0480-tools-1.js |
| toolMemo | 33682 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33683 | 1 | — | 0480-tools-1.js |
| itApi | 33684 | 8 | — | 0480-tools-1.js |
| loadCAD | 33693 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33699 | 4 | — | 0480-tools-1.js |
| cadApi | 33703 | 12 | — | 0480-tools-1.js |
| openCAD | 33715 | 4 | — | 0480-tools-1.js |
| pickCad | 33721 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33746 | 8 | — | 0480-tools-1.js |
| cadArrived | 33754 | 26 | — | 0480-tools-1.js |
| loadAR | 33781 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33784 | 4 | — | 0480-tools-1.js |
| arApi | 33790 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33797 | 3 | — | 0480-tools-1.js |
| loadTech | 33803 | 4 | — | 0480-tools-1.js |
| jsonOf | 33807 | 1 | — | 0480-tools-1.js |
| techApi | 33808 | 23 | — | 0480-tools-1.js |
| openTech | 33831 | 3 | — | 0480-tools-1.js |
| openToolLine | 33835 | 1 | — | 0480-tools-1.js |
| itKindOf | 33840 | 15 | — | 0480-tools-1.js |
| itWork | 33855 | 4 | — | 0480-tools-1.js |
| itPreview | 33860 | 8 | — | 0480-tools-1.js |
| itCommit | 33869 | 11 | — | 0480-tools-1.js |
| updateItBand | 33883 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33899 | 3 | — | 0480-tools-1.js |
| useTool | 33902 | 11 | — | 0480-tools-1.js |
| toolRow | 33913 | 5 | — | 0480-tools-1.js |
| openTools | 33918 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33984 | 2 | — | 0480-tools-1.js |
| PV | 33987 | 23 | — | 0480-tools-1.js |
| PHYS | 34012 | 144 | — | 0480-tools-1.js |
| sigDigits | 34157 | 8 | — | 0480-tools-1.js |
| sigRound | 34167 | 13 | — | 0480-tools-1.js |
| unitShow | 34181 | 1 | — | 0480-tools-1.js |
| supNum | 34182 | 1 | — | 0480-tools-1.js |
| unitDim | 34185 | 8 | — | 0480-tools-1.js |
| closedExpr | 34196 | 1 | — | 0480-tools-1.js |
| physValue | 34197 | 16 | — | 0480-tools-1.js |
| physParse | 34214 | 6 | — | 0480-tools-1.js |
| physSolve | 34226 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34273 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34470 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34471 | 1 | — | 0480-tools-1.js |
| prRng | 34474 | 5 | — | 0480-tools-1.js |
| prGcd | 34479 | 1 | — | 0480-tools-1.js |
| prQ | 34480 | 1 | — | 0480-tools-1.js |
| prQtext | 34481 | 1 | — | 0480-tools-1.js |
| prPoly | 34484 | 9 | — | 0480-tools-1.js |
| prMake | 34494 | 75 | — | 0480-tools-1.js |
| prSteps | 34570 | 1 | — | 0480-tools-1.js |
| prAsk | 34571 | 6 | — | 0480-tools-1.js |
| prAnswer | 34578 | 8 | — | 0480-tools-1.js |
| prParts | 34587 | 7 | — | 0480-tools-1.js |
| prJudge | 34595 | 23 | — | 0480-tools-1.js |
| prHint | 34619 | 11 | — | 0480-tools-1.js |
| prRedo | 34630 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34631 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34632 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34636 | 2 | — | 0480-tools-1.js |
| prIsIT | 34638 | 1 | — | 0480-tools-1.js |
| prSub | 34639 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34640 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34641 | 76 | — | 0480-tools-1.js |
| prAskIT | 34717 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34743 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34755 | 18 | — | 0480-tools-1.js |
| prHintIT | 34774 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34802 | 32 | — | 0480-tools-1.js |
| itGoName | 34950 | 6 | — | 0490-tools-2.js |
| itGo | 34956 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34961 | 23 | — | 0490-tools-2.js |
| openITIndex | 34984 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34998 | 13 | — | 0490-tools-2.js |
| prPrint | 35011 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35021 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35131 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35215 | 1 | — | 0490-tools-2.js |
| cardOf | 35224 | 1 | — | 0490-tools-2.js |
| levelName | 35225 | 1 | — | 0490-tools-2.js |
| openLearn | 35226 | 30 | — | 0490-tools-2.js |
| cardGraph | 35257 | 37 | — | 0490-tools-2.js |
| cardExample | 35298 | 18 | — | 0490-tools-2.js |
| cardSection | 35316 | 1 | — | 0490-tools-2.js |
| symLearned | 35333 | 1 | — | 0490-tools-2.js |
| symDictInto | 35334 | 25 | — | 0490-tools-2.js |
| symExample | 35363 | 7 | — | 0490-tools-2.js |
| symSlider | 35371 | 28 | — | 0490-tools-2.js |
| openSymCard | 35400 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35427 | 33 | — | 0490-tools-2.js |
| openCard | 35461 | 34 | — | 0490-tools-2.js |
| autoArgs | 35496 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35497 | 27 | — | 0490-tools-2.js |
| keyWhere | 35528 | 8 | — | 0490-tools-2.js |
| howShown | 35536 | 1 | — | 0490-tools-2.js |
| howGo | 35537 | 1 | — | 0490-tools-2.js |
| howRow | 35538 | 9 | — | 0490-tools-2.js |
| cardForLine | 35548 | 24 | — | 0490-tools-2.js |
| cardKeys | 35573 | 1 | — | 0490-tools-2.js |
| cardHow | 35578 | 7 | — | 0490-tools-2.js |
| lsE | 35586 | 1 | — | 0490-tools-2.js |
| lsS | 35587 | 1 | — | 0490-tools-2.js |
| ownText | 35589 | 1 | — | 0490-tools-2.js |
| lessonFill | 35600 | 10 | — | 0490-tools-2.js |
| prHow | 35612 | 1 | — | 0490-tools-2.js |
| unitSheet | 35615 | 10 | — | 0490-tools-2.js |
| newestLine | 35628 | 1 | — | 0490-tools-2.js |
| openToolId | 35629 | 1 | — | 0490-tools-2.js |
| open3dTry | 35630 | 7 | — | 0490-tools-2.js |
| needLine | 35637 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35638 | 36 | — | 0490-tools-2.js |
| openAppCard | 35674 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35693 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35698 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35706 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35718 | 8 | — | 0500-lists.js |
| openLists | 35726 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35750 | 2 | — | 0510-result-actions.js |
| copyActs | 35752 | 1 | — | 0510-result-actions.js |
| valueSheet | 35753 | 6 | — | 0510-result-actions.js |
| resultSheet | 35767 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35780 | 7 | — | 0510-result-actions.js |
| keepResult | 35794 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35969 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36177 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36220 | 1 | — | 0520-settings.js |
| updateChips | 36221 | 12 | — | 0520-settings.js |
| fitBar | 36241 | 6 | — | 0520-settings.js |
| fitEntry | 36266 | 27 | — | 0520-settings.js |
| fieldInSight | 36295 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36305 | 10 | — | 0520-settings.js |
| precisionOther | 36316 | 6 | — | 0520-settings.js |
| cycle | 36322 | 7 | — | 0520-settings.js |
| quickNow | 36333 | 1 | — | 0520-settings.js |
| quickSheet | 36334 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36356 | 6 | — | 0520-settings.js |
| saveSettings | 36367 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36385 | 5 | — | 0530-about.js |
| shareApp | 36391 | 6 | — | 0530-about.js |
| sendFeedback | 36399 | 9 | — | 0530-about.js |
| openAbout | 36408 | 51 | — | 0530-about.js |
| loadLicenses | 36460 | 10 | — | 0530-about.js |
| openLicenses | 36470 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36499 | 1 | — | 0540-pro.js |
| proPrompt | 36505 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36542 | 5 | — | 0540-pro.js |
| openTerms | 36550 | 1 | — | 0540-pro.js |
| cautionLine | 36556 | 4 | — | 0540-pro.js |
| joinSentences | 36561 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36566 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36578 | 1 | — | 0540-pro.js |
| PRO_LINE | 36580 | 24 | — | 0540-pro.js |
| PRO_INFO | 36605 | 32 | — | 0540-pro.js |
| proFeatures | 36641 | 7 | — | 0540-pro.js |
| proIco | 36671 | 6 | — | 0540-pro.js |
| freeFeatures | 36678 | 6 | — | 0540-pro.js |
| openPro | 36684 | 7 | — | 0540-pro.js |
| proStrip | 36695 | 18 | — | 0540-pro.js |
| fillPro | 36713 | 78 | — | 0540-pro.js |
| buyPro | 36791 | 4 | — | 0540-pro.js |
| restorePro | 36795 | 5 | — | 0540-pro.js |
| proChanged | 36801 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36817 | 30 | — | 0550-export.js |
| plainNumber | 36852 | 4 | — | 0550-export.js |
| clearHistImport | 36864 | 4 | histImport | 0550-export.js |
| importHistory | 36868 | 6 | histImport | 0550-export.js |
| csvContext | 36889 | 6 | — | 0550-export.js |
| readContext | 36895 | 13 | — | 0550-export.js |
| mapSnapshot | 36908 | 1 | — | 0550-export.js |
| fitFormOk | 36913 | 1 | — | 0550-export.js |
| histArith | 36914 | 1 | — | 0550-export.js |
| histValueOk | 36915 | 1 | — | 0550-export.js |
| saysExact | 36918 | 1 | — | 0550-export.js |
| keptValueOk | 36919 | 1 | — | 0550-export.js |
| histDec | 36927 | 1 | — | 0550-export.js |
| histKindCell | 36935 | 1 | — | 0550-export.js |
| histValueCell | 36943 | 1 | — | 0550-export.js |
| histSolFits | 36946 | 9 | — | 0550-export.js |
| histValueFits | 36958 | 21 | — | 0550-export.js |
| histToolFromFile | 36983 | 15 | — | 0550-export.js |
| exprForm | 37002 | 1 | — | 0550-export.js |
| histKeyExpr | 37003 | 1 | — | 0550-export.js |
| histFromComma | 37005 | 7 | — | 0550-export.js |
| histFromFile | 37016 | 6 | — | 0550-export.js |
| histExprFromFile | 37025 | 4 | — | 0550-export.js |
| histMinute | 37031 | 1 | — | 0550-export.js |
| histFileSame | 37044 | 23 | — | 0550-export.js |
| histAnswerKey | 37070 | 6 | — | 0550-export.js |
| histSameLine | 37079 | 2 | — | 0550-export.js |
| renumberRead | 37085 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37100 | 6 | — | 0550-export.js |
| parseHistoryFile | 37107 | 94 | — | 0550-export.js |
| histCsvKey | 37226 | 1 | — | 0550-export.js |
| readHistoryFile | 37235 | 85 | histPinned | 0550-export.js |
| historyFileText | 37324 | 1 | — | 0550-export.js |
| exportHistory | 37327 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37358 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37363 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37371 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37381 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37387 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37396 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37414 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37444 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37467 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37474 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37511 | 7 | — | 0570-back-pause.js |
| resetKeys | 37522 | 5 | — | 0570-back-pause.js |
| resetSheet | 37527 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37552 | 12 | — | 0570-back-pause.js |
| undoReady | 37566 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37570 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37572 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37575 | 7 | — | 0570-back-pause.js |
| resetAll | 37582 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37612 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37621 | 23 | — | 0570-back-pause.js |
| defsOf | 37644 | 1 | — | 0570-back-pause.js |
| namesGone | 37646 | 10 | — | 0570-back-pause.js |
| putBackLater | 37659 | 7 | — | 0570-back-pause.js |
| lostSheet | 37668 | 10 | — | 0570-back-pause.js |
| resetUndo | 37678 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37739 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37748 | 4 | — | 0570-back-pause.js |
| plainObj | 37752 | 1 | — | 0570-back-pause.js |
| keptInner | 37754 | 1 | — | 0570-back-pause.js |
| nameOk | 37756 | 1 | — | 0570-back-pause.js |
| textOk | 37757 | 1 | — | 0570-back-pause.js |
| defVarOk | 37758 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37759 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37762 | 2 | — | 0570-back-pause.js |
| backupValue | 37765 | 57 | — | 0570-back-pause.js |
| backupCheck | 37825 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37874 | 4 | — | 0570-back-pause.js |
| utf8Size | 37899 | 10 | — | 0570-back-pause.js |
| megabytes | 37909 | 1 | — | 0570-back-pause.js |
| groupedInt | 37910 | 1 | — | 0570-back-pause.js |
| backupOver | 37912 | 35 | — | 0570-back-pause.js |
| backupData | 37948 | 24 | — | 0570-back-pause.js |
| backupExport | 37972 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38009 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38023 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38041 | 13 | — | 0570-back-pause.js |
| backupArrived | 38055 | 7 | — | 0570-back-pause.js |
| backupSheet | 38063 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38093 | 1 | — | 0570-back-pause.js |
| defineEach | 38095 | 13 | — | 0570-back-pause.js |
| backupApply | 38108 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38159 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38160 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38193 | 3 | — | 0580-boot.js |
| activeSkin | 38196 | 1 | — | 0580-boot.js |
| skinFace | 38198 | 6 | — | 0580-boot.js |
| openSettingAt | 38205 | 8 | — | 0580-boot.js |
| openThemes | 38214 | 5 | — | 0580-boot.js |
| closeSkinTip | 38224 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38225 | 21 | skinTip | 0580-boot.js |
| tellBars | 38249 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38259 | 7 | — | 0580-boot.js |
| addKeyHint | 38267 | 4 | — | 0580-boot.js |
| syncKeyHints | 38271 | 6 | — | 0580-boot.js |
| fitKeyHints | 38279 | 13 | — | 0580-boot.js |
| applyTheme | 38293 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38324 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38349 | 19 | — | 0580-boot.js |
| chooseLanguage | 38371 | 5 | — | 0580-boot.js |
| langAutoLabel | 38377 | 5 | — | 0580-boot.js |
| langAutoNote | 38382 | 1 | — | 0580-boot.js |
| setLanguage | 38383 | 25 | — | 0580-boot.js |
| boot | 38432 | 29 | — | 0580-boot.js |
| startupMark | 38466 | 8 | — | 0580-boot.js |
| startEngine | 38474 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
