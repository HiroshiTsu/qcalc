# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,634、ページの関数の一番上の関数 1,759、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24308 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32357 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31378 | 679 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25724 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5515 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24052 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33244 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29194 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27169 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14391 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36072 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17754 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26382 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23137 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9411 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20443 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34372 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22130 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21215 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17977 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22929 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11832 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30978 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27538 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18541 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34074 | 146 | tools | 0480-tools-1.js |
| revShells | 17233 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17497 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 4944 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15095 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12001 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29431 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11153 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27719 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8527 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27832 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31251 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 57 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13143 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38261 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5444 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5444 | 3 | 2 | commit, commitWork |
| skinTip | 38326 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5444 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12490 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13143 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36964 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28619 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36478 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5444 | 2 | 1 | commitWork |
| flashTimer | 5808 | 2 | 1 | flashRecorded |
| iRad | 15501 | 2 | 1 | computeCurveSolid |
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
| askExact | 8322 | 6 | — | 0120-giac-3.js |
| askValue | 8328 | 8 | — | 0120-giac-3.js |
| sameAsShown | 8337 | 12 | — | 0120-giac-3.js |
| knowSure | 8351 | 26 | — | 0120-giac-3.js |
| sureRefs | 8378 | 6 | — | 0120-giac-3.js |
| lineAgain | 8389 | 1 | — | 0120-giac-3.js |
| ungrouped | 8390 | 1 | — | 0120-giac-3.js |
| bigExact | 8391 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8432 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8444 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8450 | 4 | — | 0120-giac-3.js |
| insertResult | 8455 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8494 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8503 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8505 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8511 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8512 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8520 | 1 | — | 0120-giac-3.js |
| renderHistory | 8528 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8567 | 4 | — | 0120-giac-3.js |
| drawOlder | 8571 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8586 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8590 | 12 | — | 0120-giac-3.js |
| historyItem | 8603 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8666 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8692 | 16 | — | 0120-giac-3.js |
| oneItems | 8715 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8716 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8717 | 11 | — | 0120-giac-3.js |
| oneLines | 8728 | 14 | — | 0120-giac-3.js |
| edgeFade | 8744 | 6 | — | 0120-giac-3.js |
| fadeSel | 8754 | 1 | — | 0120-giac-3.js |
| fadesIn | 8755 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8768 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8780 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8811 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8863 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8864 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8872 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8907 | 1 | — | 0120-giac-3.js |
| historyMenu | 8908 | 93 | — | 0120-giac-3.js |
| functionOfX | 9004 | 8 | — | 0120-giac-3.js |
| outerParens | 9013 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9032 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9091 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9101 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9111 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9124 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9129 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9141 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9143 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9156 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9159 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9179 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9185 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9186 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9193 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9223 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9224 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9228 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9246 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9364 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9411 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9602 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9664 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9699 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9720 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10834 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10848 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10851 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10857 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10858 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10875 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10879 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10880 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10892 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10902 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10964 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11004 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11137 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11179 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11186 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11187 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11199 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11200 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11201 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11202 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11208 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11234 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11245 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11259 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11327 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11369 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11378 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11387 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11396 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11406 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11422 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11430 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11436 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11452 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11457 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11469 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11470 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11472 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11475 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11481 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11494 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11495 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11497 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11504 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11522 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11533 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11538 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11552 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11568 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11575 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11583 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11584 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11633 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11635 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11682 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11700 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11708 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11729 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11730 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11743 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11759 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11793 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11807 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11814 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11815 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11827 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11832 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11993 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12003 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12021 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12030 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12051 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12057 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12078 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12084 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12094 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12109 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12141 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12146 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12185 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12215 | 4 | — | 0150-a-line-of-the.js |
| layers | 12219 | 17 | — | 0150-a-line-of-the.js |
| panel | 12238 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12283 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12358 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12366 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12383 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12434 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12464 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12491 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12496 | 14 | — | 0160-examples.js |
| runStarter | 12510 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12520 | 1 | — | 0160-examples.js |
| useExample | 12662 | 4 | — | 0160-examples.js |
| openExamples | 12666 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12702 | 8 | — | 0170-catalogs.js |
| readCatalog | 12710 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12764 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12772 | 7 | — | 0170-catalogs.js |
| catName | 12820 | 1 | — | 0170-catalogs.js |
| openCatalog | 12982 | 68 | — | 0170-catalogs.js |
| localName | 13055 | 8 | — | 0170-catalogs.js |
| catalogRow | 13063 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13103 | 6 | — | 0170-catalogs.js |
| argSep | 13111 | 1 | — | 0170-catalogs.js |
| syntaxText | 13112 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13123 | 4 | — | 0170-catalogs.js |
| useItem | 13127 | 5 | — | 0170-catalogs.js |
| unitText | 13170 | 5 | — | 0170-catalogs.js |
| loadSugData | 13175 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13182 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13210 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13226 | 15 | — | 0170-catalogs.js |
| unitsIn | 13243 | 14 | — | 0170-catalogs.js |
| unitNote | 13257 | 1 | — | 0170-catalogs.js |
| conversionChips | 13285 | 13 | — | 0170-catalogs.js |
| nameChips | 13300 | 40 | — | 0170-catalogs.js |
| unitCategory | 13341 | 4 | — | 0170-catalogs.js |
| showSuggest | 13345 | 11 | — | 0170-catalogs.js |
| applySuggest | 13357 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13384 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13426 | 62 | — | 0170-catalogs.js |
| argContext | 13494 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13512 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13549 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13581 | 1 | — | 0180-plot.js |
| topParts | 13583 | 12 | — | 0180-plot.js |
| topEquals | 13596 | 9 | — | 0180-plot.js |
| polarText | 13606 | 1 | — | 0180-plot.js |
| lineItems | 13608 | 28 | — | 0180-plot.js |
| equal2dKey | 13640 | 1 | — | 0180-plot.js |
| equal2dFor | 13641 | 9 | — | 0180-plot.js |
| plotItems | 13650 | 7 | — | 0180-plot.js |
| itemDefines | 13660 | 1 | — | 0180-plot.js |
| boxKind | 13675 | 1 | — | 0180-plot.js |
| tRange | 13677 | 1 | — | 0180-plot.js |
| sampleCurve | 13679 | 28 | — | 0180-plot.js |
| marchCells | 13709 | 48 | — | 0180-plot.js |
| gridAxis | 13757 | 1 | — | 0180-plot.js |
| computeImplicit | 13759 | 50 | — | 0180-plot.js |
| implicitWindow | 13810 | 8 | — | 0180-plot.js |
| shownExpr | 13821 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13833 | 1 | — | 0190-sliders.js |
| fkLetters | 13836 | 4 | — | 0190-sliders.js |
| sliderLetters | 13840 | 10 | — | 0190-sliders.js |
| withSliders | 13851 | 4 | — | 0190-sliders.js |
| sliderOf | 13858 | 9 | — | 0190-sliders.js |
| sliderSet | 13867 | 5 | — | 0190-sliders.js |
| sliderValues | 13872 | 5 | — | 0190-sliders.js |
| sliderShown | 13877 | 1 | — | 0190-sliders.js |
| sliderBox | 13880 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14008 | 22 | — | 0190-sliders.js |
| sliderGif | 14032 | 39 | — | 0190-sliders.js |
| frameWithBand | 14072 | 12 | — | 0190-sliders.js |
| closedCurve | 14086 | 6 | — | 0190-sliders.js |
| selfCrossings | 14098 | 35 | — | 0190-sliders.js |
| crossesItself | 14133 | 40 | — | 0190-sliders.js |
| polarCover | 14182 | 42 | — | 0190-sliders.js |
| overlapShare | 14224 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14264 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14295 | 1 | — | 0190-sliders.js |
| curveValue | 14296 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14317 | 23 | — | 0190-sliders.js |
| computeCurves | 14340 | 12 | — | 0190-sliders.js |
| curvesBox | 14353 | 8 | — | 0190-sliders.js |
| drawCurves | 14361 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14381 | 10 | — | 0190-sliders.js |
| openPlot | 14391 | 213 | — | 0190-sliders.js |
| openPlotWith | 14612 | 30 | — | 0190-sliders.js |
| askEngine | 14647 | 4 | — | 0190-sliders.js |
| askNumber | 14656 | 4 | — | 0190-sliders.js |
| askText | 14662 | 1 | — | 0190-sliders.js |
| withoutC | 14666 | 8 | — | 0190-sliders.js |
| applyPending | 14675 | 45 | — | 0190-sliders.js |
| compute | 14720 | 98 | — | 0190-sliders.js |
| autoView | 14818 | 50 | — | 0190-sliders.js |
| ctlRoom | 14869 | 4 | — | 0190-sliders.js |
| withoutRoom | 14874 | 5 | — | 0190-sliders.js |
| gifRoom | 14880 | 5 | — | 0190-sliders.js |
| niceStep | 14885 | 6 | — | 0190-sliders.js |
| fmt | 14892 | 7 | — | 0190-sliders.js |
| gridValues | 14901 | 8 | — | 0190-sliders.js |
| viewOk | 14910 | 4 | — | 0190-sliders.js |
| draw | 14914 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15025 | 27 | — | 0190-sliders.js |
| shortValue | 15054 | 10 | — | 0190-sliders.js |
| zoom | 15064 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15095 | 134 | — | 0190-sliders.js |
| showPoint | 15229 | 22 | — | 0190-sliders.js |
| setItems | 15252 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15284 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15332 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15333 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15338 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15354 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15358 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15359 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15374 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15403 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15413 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15438 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15505 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15507 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15511 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15522 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15533 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15543 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15569 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15587 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15611 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15623 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15635 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15637 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15645 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15665 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15688 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15696 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15698 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15712 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15738 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15740 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15746 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15761 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15769 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15771 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15791 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15814 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15820 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15827 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15849 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15880 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15886 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15896 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15928 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15948 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15950 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15960 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15978 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15986 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15993 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16010 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16022 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16035 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16037 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16042 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16048 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16049 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16051 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16052 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16059 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16069 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16077 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16129 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16134 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16142 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16157 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16189 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16258 | 65 | — | 0230-area.js |
| syncAreaBox | 16324 | 8 | — | 0230-area.js |
| setAreaOpen | 16334 | 11 | — | 0230-area.js |
| revToggled | 16347 | 11 | — | 0230-area.js |
| revFailed | 16366 | 6 | — | 0230-area.js |
| revLit | 16372 | 1 | — | 0230-area.js |
| revTo3d | 16373 | 25 | — | 0230-area.js |
| revHint | 16400 | 13 | — | 0230-area.js |
| revReady | 16415 | 7 | — | 0230-area.js |
| buildShapes | 16426 | 27 | — | 0230-area.js |
| buildShapes2d | 16453 | 1 | — | 0230-area.js |
| drawShape2d | 16456 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16468 | 23 | — | 0230-area.js |
| areaG | 16491 | 1 | — | 0230-area.js |
| areaTyped | 16495 | 1 | — | 0230-area.js |
| areaPairChanged | 16496 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16568 | 16 | — | 0230-area.js |
| findCrossings | 16588 | 44 | — | 0230-area.js |
| crossingsOver | 16635 | 12 | — | 0230-area.js |
| niceNumber | 16649 | 14 | — | 0230-area.js |
| short | 16663 | 1 | — | 0230-area.js |
| splitRoots | 16665 | 8 | — | 0230-area.js |
| computeArea | 16676 | 12 | — | 0230-area.js |
| areaNotDrawn | 16689 | 10 | — | 0230-area.js |
| areaKey | 16700 | 4 | — | 0230-area.js |
| showAreaMode | 16704 | 7 | — | 0230-area.js |
| setAreaMode | 16711 | 11 | — | 0230-area.js |
| revealArea | 16723 | 9 | — | 0230-area.js |
| computeAreaOnly | 16733 | 95 | — | 0230-area.js |
| seriesY | 16830 | 11 | — | 0230-area.js |
| drawArea | 16841 | 88 | — | 0230-area.js |
| fmtK | 16930 | 5 | — | 0230-area.js |
| revState | 16936 | 4 | — | 0230-area.js |
| revUndoable | 16940 | 12 | — | 0230-area.js |
| revRestore | 16952 | 7 | — | 0230-area.js |
| revOpen | 16960 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16979 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16980 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16982 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16987 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16999 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17002 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17015 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17030 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17079 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17086 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17093 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17104 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17127 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17148 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17162 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17172 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17176 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17231 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17233 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17379 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17406 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17497 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17643 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17675 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17688 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17704 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17705 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17707 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17719 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17732 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17739 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17743 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17754 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17960 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17977 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18143 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18161 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18164 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18188 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18208 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18215 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18240 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18253 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18319 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18432 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18467 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18480 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18510 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18532 | 1 | — | 0260-volume.js |
| shapeTo3d | 18534 | 7 | — | 0260-volume.js |
| buildVolume3d | 18541 | 146 | — | 0260-volume.js |
| volumeAuto | 18689 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18701 | 7 | — | 0260-volume.js |
| drawSphere | 18710 | 26 | — | 0260-volume.js |
| clearVolume | 18737 | 8 | — | 0260-volume.js |
| setVolumeShade | 18747 | 15 | — | 0260-volume.js |
| solidNow | 18770 | 7 | — | 0260-volume.js |
| showSolidValues | 18777 | 17 | — | 0260-volume.js |
| solidRefresh | 18795 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18800 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18807 | 30 | — | 0260-volume.js |
| volumeSetup | 18838 | 10 | — | 0260-volume.js |
| realRegion | 18858 | 10 | — | 0260-volume.js |
| findRealRegion | 18868 | 58 | — | 0260-volume.js |
| signChanges | 18927 | 9 | — | 0260-volume.js |
| polar | 18936 | 1 | — | 0260-volume.js |
| regionExpr | 18939 | 6 | — | 0260-volume.js |
| regionNumeric | 18947 | 10 | — | 0260-volume.js |
| regionDigits | 18958 | 1 | — | 0260-volume.js |
| regionExact | 18964 | 1 | — | 0260-volume.js |
| regionIntegral | 18967 | 8 | — | 0260-volume.js |
| aboutValue | 18976 | 1 | — | 0260-volume.js |
| computeVolume | 18979 | 32 | — | 0260-volume.js |
| encOffer | 19014 | 9 | — | 0260-volume.js |
| computeSurface | 19025 | 71 | — | 0260-volume.js |
| encD | 19119 | 1 | — | 0260-volume.js |
| encGrid | 19121 | 5 | — | 0260-volume.js |
| encParts | 19127 | 22 | — | 0260-volume.js |
| encEdge | 19151 | 14 | — | 0260-volume.js |
| nearSimples | 19166 | 12 | — | 0260-volume.js |
| nearSimple | 19178 | 1 | — | 0260-volume.js |
| shiftSq | 19180 | 1 | — | 0260-volume.js |
| encValues | 19182 | 1 | — | 0260-volume.js |
| encRound | 19184 | 39 | — | 0260-volume.js |
| encRect | 19225 | 33 | — | 0260-volume.js |
| encSum | 19260 | 28 | — | 0260-volume.js |
| encNumeric | 19290 | 6 | — | 0260-volume.js |
| encText | 19297 | 12 | — | 0260-volume.js |
| encExpr | 19311 | 13 | — | 0260-volume.js |
| encIntegral | 19326 | 20 | — | 0260-volume.js |
| encRegion | 19349 | 34 | — | 0260-volume.js |
| computeEnclosed | 19384 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19474 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19475 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19488 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19500 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19521 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19523 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19623 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19696 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19713 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19713 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19715 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19723 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19738 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19746 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19752 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19787 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19797 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19809 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19893 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19899 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19908 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19987 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19989 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19998 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20023 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20054 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20120 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20140 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20153 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20164 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20165 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20171 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20229 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20230 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20230 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20231 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20232 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20233 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20234 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20271 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20285 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20286 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20292 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20316 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20325 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20360 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20367 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20370 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20377 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20395 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20402 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20430 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20437 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20442 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20443 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 20633 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20646 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20696 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20704 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20720 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20754 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20772 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20773 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20780 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20786 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20798 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20803 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20818 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20837 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20858 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20908 | 10 | — | 0290-3d-plot-1.js |
| labText | 20919 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20922 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20923 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20934 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20949 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20954 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20973 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20988 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21017 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21019 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21021 | 1 | — | 0290-3d-plot-1.js |
| digits | 21023 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21033 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21037 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21044 | 29 | — | 0290-3d-plot-1.js |
| digText | 21074 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21083 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21085 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21087 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21091 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21103 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21183 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21192 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21208 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21215 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21388 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21415 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21444 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21465 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21477 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21490 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21503 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21561 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21564 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21593 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21671 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21702 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21743 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21788 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21795 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21801 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21810 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21815 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21821 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21822 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21823 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21827 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21828 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21829 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21837 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21889 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21913 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21970 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22000 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22033 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22057 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22064 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22123 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22130 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22341 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22360 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22403 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22406 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22407 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22409 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22413 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22419 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22534 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22583 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22603 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22738 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22751 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22808 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22929 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23094 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23137 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23338 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23359 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23361 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23372 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23391 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23422 | 1 | — | 0310-3d-plot-3.js |
| pp | 23424 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23427 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23434 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23444 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23451 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23489 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23529 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23537 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23544 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23574 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23576 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23583 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23600 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23614 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23689 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23804 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23874 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23903 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23956 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23981 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24040 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24052 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24304 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24308 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25095 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25108 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25129 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25160 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25380 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25381 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25383 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25392 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25393 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25395 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25398 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25399 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25405 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25416 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25417 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25430 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25463 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25477 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25497 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25520 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25544 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25564 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25581 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25586 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25592 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25606 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25607 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25624 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25650 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25661 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25685 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25698 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25724 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26267 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26273 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26275 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26294 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26352 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26356 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26362 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26370 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26382 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26584 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26646 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26649 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26652 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26653 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26654 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26680 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26687 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26699 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26708 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26728 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26751 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26757 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26761 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26780 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26818 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26862 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26896 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26898 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26899 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26905 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26907 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26919 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26932 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26944 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26955 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26974 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26987 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27009 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27016 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27028 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27033 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27078 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27106 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27121 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27169 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27389 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27414 | 14 | — | 0380-user-definitions.js |
| noteNames | 27429 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27448 | 8 | — | 0380-user-definitions.js |
| noArgument | 27457 | 1 | — | 0380-user-definitions.js |
| savedForm | 27459 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27464 | 30 | — | 0380-user-definitions.js |
| renameDef | 27498 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27509 | 5 | — | 0380-user-definitions.js |
| defsNow | 27515 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27521 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27537 | 1 | — | 0380-user-definitions.js |
| openDefs | 27538 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27693 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27701 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27720 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27748 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27758 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27759 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27768 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27779 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27789 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27833 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27854 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27866 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27879 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27892 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27893 | 28 | — | 0400-history-search-selection.js |
| selKey | 27926 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27927 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27951 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27976 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27984 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28013 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28021 | 12 | — | 0400-history-search-selection.js |
| selMore | 28033 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28106 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28111 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28123 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28124 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28140 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28149 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28179 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28193 | 7 | — | 0410-memory-keys.js |
| showMemory | 28200 | 10 | — | 0410-memory-keys.js |
| memOp | 28216 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28235 | 1 | — | 0410-memory-keys.js |
| memRecall | 28244 | 3 | — | 0410-memory-keys.js |
| memAdd | 28249 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28319 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28325 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28342 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28347 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28364 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28374 | 5 | — | 0420-what-is-new.js |
| CARDS | 28381 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28389 | 5 | — | 0420-what-is-new.js |
| closeNews | 28396 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28397 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28441 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28464 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28465 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28468 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28479 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28481 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28510 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28520 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28525 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28534 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28584 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28586 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28602 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 28611 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28620 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 28628 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 28630 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28648 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28670 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28688 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28697 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28714 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28717 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28723 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28732 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28742 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28753 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28778 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28782 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28789 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28810 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28811 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28825 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28831 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28837 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28852 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28956 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28963 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28991 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28997 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29006 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29013 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29020 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29022 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29028 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29033 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29038 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29039 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29040 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29049 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29054 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29065 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29072 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29096 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29099 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29116 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29147 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29154 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29157 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29160 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29164 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29175 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29194 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29416 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29434 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29436 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29444 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29447 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29456 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29463 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29470 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29498 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29499 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29503 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29515 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29529 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29591 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29624 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 29711 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29724 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29761 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29763 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29765 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29768 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29775 | 1 | — | 0440-everyday-calculations.js |
| grown | 29778 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29780 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29859 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29861 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29900 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29907 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29909 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29910 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29912 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29912 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29914 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29916 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29919 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29923 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29923 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29925 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29926 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29927 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29929 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29931 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29944 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29948 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29949 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29953 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30012 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30022 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30032 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30130 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30204 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30253 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30330 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30374 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30384 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30444 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30453 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30473 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30474 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30475 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30477 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30480 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30481 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30527 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30542 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30546 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30552 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30558 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30605 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30621 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30623 | 5 | — | 0460-statistics-1.js |
| statNum | 30629 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30644 | 5 | — | 0460-statistics-1.js |
| statVal | 30653 | 4 | — | 0460-statistics-1.js |
| statPlain | 30665 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30676 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30688 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30700 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30713 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30720 | 4 | — | 0460-statistics-1.js |
| statMedian | 30730 | 1 | — | 0460-statistics-1.js |
| statSum | 30734 | 5 | — | 0460-statistics-1.js |
| statOne | 30740 | 17 | — | 0460-statistics-1.js |
| allSame | 30760 | 1 | — | 0460-statistics-1.js |
| statLine | 30763 | 17 | — | 0460-statistics-1.js |
| statR2 | 30782 | 10 | — | 0460-statistics-1.js |
| statModels | 30793 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30910 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30924 | 1 | — | 0460-statistics-1.js |
| notePut | 30925 | 1 | — | 0460-statistics-1.js |
| noteSum | 30926 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30927 | 21 | — | 0460-statistics-1.js |
| slipKey | 30976 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30978 | 155 | — | 0460-statistics-1.js |
| importDecode | 31148 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31165 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31186 | 7 | — | 0460-statistics-1.js |
| importParse | 31194 | 33 | — | 0460-statistics-1.js |
| importFailText | 31227 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31238 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31253 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31328 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31352 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31358 | 2 | — | 0460-statistics-1.js |
| noteWord | 31362 | 1 | — | 0460-statistics-1.js |
| noteUses | 31364 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31378 | 679 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32062 | 9 | — | 0460-statistics-1.js |
| DISTS | 32072 | 7 | — | 0460-statistics-1.js |
| distCheck | 32081 | 7 | — | 0460-statistics-1.js |
| distPdf | 32089 | 14 | — | 0460-statistics-1.js |
| distMoments | 32124 | 7 | — | 0470-statistics-2.js |
| distRange | 32131 | 8 | — | 0470-statistics-2.js |
| distExpr | 32145 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32162 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32205 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32233 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32249 | 8 | — | 0470-statistics-2.js |
| tickNum | 32257 | 1 | — | 0470-statistics-2.js |
| binStep | 32261 | 10 | — | 0470-statistics-2.js |
| statPoly | 32272 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32293 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32295 | 1 | — | 0470-statistics-2.js |
| statsNow | 32301 | 1 | — | 0470-statistics-2.js |
| statsWith | 32308 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32320 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32343 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32357 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33102 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33106 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33107 | 1 | — | 0470-statistics-2.js |
| unitKind | 33118 | 1 | — | 0470-statistics-2.js |
| convUnits | 33121 | 1 | — | 0470-statistics-2.js |
| unitShort | 33123 | 1 | — | 0470-statistics-2.js |
| unitName | 33125 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33127 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33128 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33130 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33132 | 4 | — | 0470-statistics-2.js |
| plainText | 33142 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33144 | 6 | — | 0470-statistics-2.js |
| currencySign | 33151 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33156 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33158 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33161 | 1 | — | 0470-statistics-2.js |
| unitParts | 33163 | 12 | — | 0470-statistics-2.js |
| unitFind | 33176 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33190 | 33 | — | 0470-statistics-2.js |
| openConverter | 33225 | 5 | — | 0470-statistics-2.js |
| convertPane | 33237 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33244 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33697 | 1 | — | 0480-tools-1.js |
| toolMatches | 33698 | 6 | — | 0480-tools-1.js |
| toolTexts | 33709 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33722 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33731 | 4 | — | 0480-tools-1.js |
| toolMoment | 33740 | 1 | — | 0480-tools-1.js |
| toolCopy | 33741 | 1 | — | 0480-tools-1.js |
| toolKeep | 33742 | 1 | — | 0480-tools-1.js |
| toolMemo | 33744 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33745 | 1 | — | 0480-tools-1.js |
| itApi | 33746 | 8 | — | 0480-tools-1.js |
| loadCAD | 33755 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33761 | 4 | — | 0480-tools-1.js |
| cadApi | 33765 | 12 | — | 0480-tools-1.js |
| openCAD | 33777 | 4 | — | 0480-tools-1.js |
| pickCad | 33783 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33808 | 8 | — | 0480-tools-1.js |
| cadArrived | 33816 | 26 | — | 0480-tools-1.js |
| loadAR | 33843 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33846 | 4 | — | 0480-tools-1.js |
| arApi | 33852 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33859 | 3 | — | 0480-tools-1.js |
| loadTech | 33865 | 4 | — | 0480-tools-1.js |
| jsonOf | 33869 | 1 | — | 0480-tools-1.js |
| techApi | 33870 | 23 | — | 0480-tools-1.js |
| openTech | 33893 | 3 | — | 0480-tools-1.js |
| openToolLine | 33897 | 1 | — | 0480-tools-1.js |
| itKindOf | 33902 | 15 | — | 0480-tools-1.js |
| itWork | 33917 | 4 | — | 0480-tools-1.js |
| itPreview | 33922 | 8 | — | 0480-tools-1.js |
| itCommit | 33931 | 11 | — | 0480-tools-1.js |
| updateItBand | 33945 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33961 | 3 | — | 0480-tools-1.js |
| useTool | 33964 | 11 | — | 0480-tools-1.js |
| toolRow | 33975 | 5 | — | 0480-tools-1.js |
| openTools | 33980 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34046 | 2 | — | 0480-tools-1.js |
| PV | 34049 | 23 | — | 0480-tools-1.js |
| PHYS | 34074 | 146 | — | 0480-tools-1.js |
| sigDigits | 34221 | 8 | — | 0480-tools-1.js |
| sigRound | 34231 | 13 | — | 0480-tools-1.js |
| unitShow | 34245 | 1 | — | 0480-tools-1.js |
| supNum | 34246 | 1 | — | 0480-tools-1.js |
| unitDim | 34249 | 8 | — | 0480-tools-1.js |
| closedExpr | 34260 | 1 | — | 0480-tools-1.js |
| physValue | 34261 | 16 | — | 0480-tools-1.js |
| physParse | 34278 | 6 | — | 0480-tools-1.js |
| physAsk | 34297 | 1 | — | 0480-tools-1.js |
| physGate | 34299 | 21 | — | 0480-tools-1.js |
| physSolve | 34320 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34372 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34569 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34570 | 1 | — | 0480-tools-1.js |
| prRng | 34573 | 5 | — | 0480-tools-1.js |
| prGcd | 34578 | 1 | — | 0480-tools-1.js |
| prQ | 34579 | 1 | — | 0480-tools-1.js |
| prQtext | 34580 | 1 | — | 0480-tools-1.js |
| prPoly | 34583 | 9 | — | 0480-tools-1.js |
| prMake | 34593 | 75 | — | 0480-tools-1.js |
| prSteps | 34669 | 1 | — | 0480-tools-1.js |
| prAsk | 34670 | 6 | — | 0480-tools-1.js |
| prAnswer | 34677 | 8 | — | 0480-tools-1.js |
| prParts | 34686 | 7 | — | 0480-tools-1.js |
| prJudge | 34694 | 23 | — | 0480-tools-1.js |
| prHint | 34718 | 11 | — | 0480-tools-1.js |
| prRedo | 34729 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34730 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34731 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34735 | 2 | — | 0480-tools-1.js |
| prIsIT | 34737 | 1 | — | 0480-tools-1.js |
| prSub | 34738 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34739 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34740 | 76 | — | 0480-tools-1.js |
| prAskIT | 34816 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34842 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34854 | 18 | — | 0480-tools-1.js |
| prHintIT | 34873 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34901 | 32 | — | 0480-tools-1.js |
| itGoName | 35049 | 6 | — | 0490-tools-2.js |
| itGo | 35055 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35060 | 23 | — | 0490-tools-2.js |
| openITIndex | 35083 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35097 | 13 | — | 0490-tools-2.js |
| prPrint | 35110 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35120 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35230 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35314 | 1 | — | 0490-tools-2.js |
| cardOf | 35323 | 1 | — | 0490-tools-2.js |
| levelName | 35324 | 1 | — | 0490-tools-2.js |
| openLearn | 35325 | 30 | — | 0490-tools-2.js |
| cardGraph | 35356 | 37 | — | 0490-tools-2.js |
| cardExample | 35397 | 18 | — | 0490-tools-2.js |
| cardSection | 35415 | 1 | — | 0490-tools-2.js |
| symLearned | 35432 | 1 | — | 0490-tools-2.js |
| symDictInto | 35433 | 25 | — | 0490-tools-2.js |
| symExample | 35462 | 7 | — | 0490-tools-2.js |
| symSlider | 35470 | 28 | — | 0490-tools-2.js |
| openSymCard | 35499 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35526 | 33 | — | 0490-tools-2.js |
| openCard | 35560 | 34 | — | 0490-tools-2.js |
| autoArgs | 35595 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35596 | 27 | — | 0490-tools-2.js |
| keyWhere | 35627 | 8 | — | 0490-tools-2.js |
| howShown | 35635 | 1 | — | 0490-tools-2.js |
| howGo | 35636 | 1 | — | 0490-tools-2.js |
| howRow | 35637 | 9 | — | 0490-tools-2.js |
| cardForLine | 35647 | 24 | — | 0490-tools-2.js |
| cardKeys | 35672 | 1 | — | 0490-tools-2.js |
| cardHow | 35677 | 7 | — | 0490-tools-2.js |
| lsE | 35685 | 1 | — | 0490-tools-2.js |
| lsS | 35686 | 1 | — | 0490-tools-2.js |
| ownText | 35688 | 1 | — | 0490-tools-2.js |
| lessonFill | 35699 | 10 | — | 0490-tools-2.js |
| prHow | 35711 | 1 | — | 0490-tools-2.js |
| unitSheet | 35714 | 10 | — | 0490-tools-2.js |
| newestLine | 35727 | 1 | — | 0490-tools-2.js |
| openToolId | 35728 | 1 | — | 0490-tools-2.js |
| open3dTry | 35729 | 7 | — | 0490-tools-2.js |
| needLine | 35736 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35737 | 36 | — | 0490-tools-2.js |
| openAppCard | 35773 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35792 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35797 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35805 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35817 | 8 | — | 0500-lists.js |
| openLists | 35825 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35849 | 2 | — | 0510-result-actions.js |
| copyActs | 35851 | 1 | — | 0510-result-actions.js |
| valueSheet | 35852 | 6 | — | 0510-result-actions.js |
| resultSheet | 35866 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35879 | 7 | — | 0510-result-actions.js |
| keepResult | 35894 | 56 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36072 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36280 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36323 | 1 | — | 0520-settings.js |
| updateChips | 36324 | 12 | — | 0520-settings.js |
| fitBar | 36344 | 6 | — | 0520-settings.js |
| fitEntry | 36369 | 27 | — | 0520-settings.js |
| fieldInSight | 36398 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36408 | 10 | — | 0520-settings.js |
| precisionOther | 36419 | 6 | — | 0520-settings.js |
| cycle | 36425 | 7 | — | 0520-settings.js |
| quickNow | 36436 | 1 | — | 0520-settings.js |
| quickSheet | 36437 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36459 | 6 | — | 0520-settings.js |
| saveSettings | 36470 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36488 | 5 | — | 0530-about.js |
| shareApp | 36494 | 6 | — | 0530-about.js |
| sendFeedback | 36502 | 9 | — | 0530-about.js |
| openAbout | 36511 | 51 | — | 0530-about.js |
| loadLicenses | 36563 | 10 | — | 0530-about.js |
| openLicenses | 36573 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36602 | 1 | — | 0540-pro.js |
| proPrompt | 36608 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36645 | 5 | — | 0540-pro.js |
| openTerms | 36653 | 1 | — | 0540-pro.js |
| cautionLine | 36659 | 4 | — | 0540-pro.js |
| joinSentences | 36664 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36669 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36681 | 1 | — | 0540-pro.js |
| PRO_LINE | 36683 | 24 | — | 0540-pro.js |
| PRO_INFO | 36708 | 32 | — | 0540-pro.js |
| proFeatures | 36744 | 7 | — | 0540-pro.js |
| proIco | 36774 | 6 | — | 0540-pro.js |
| freeFeatures | 36781 | 6 | — | 0540-pro.js |
| openPro | 36787 | 7 | — | 0540-pro.js |
| proStrip | 36798 | 18 | — | 0540-pro.js |
| fillPro | 36816 | 78 | — | 0540-pro.js |
| buyPro | 36894 | 4 | — | 0540-pro.js |
| restorePro | 36898 | 5 | — | 0540-pro.js |
| proChanged | 36904 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36920 | 30 | — | 0550-export.js |
| plainNumber | 36955 | 4 | — | 0550-export.js |
| clearHistImport | 36967 | 4 | histImport | 0550-export.js |
| importHistory | 36971 | 6 | histImport | 0550-export.js |
| csvContext | 36992 | 6 | — | 0550-export.js |
| readContext | 36998 | 13 | — | 0550-export.js |
| mapSnapshot | 37011 | 1 | — | 0550-export.js |
| fitFormOk | 37016 | 1 | — | 0550-export.js |
| histArith | 37017 | 1 | — | 0550-export.js |
| histValueOk | 37018 | 1 | — | 0550-export.js |
| saysExact | 37021 | 1 | — | 0550-export.js |
| keptValueOk | 37022 | 1 | — | 0550-export.js |
| histDec | 37030 | 1 | — | 0550-export.js |
| histKindCell | 37038 | 1 | — | 0550-export.js |
| histValueCell | 37046 | 1 | — | 0550-export.js |
| histSolFits | 37049 | 9 | — | 0550-export.js |
| histValueFits | 37061 | 21 | — | 0550-export.js |
| histToolFromFile | 37086 | 15 | — | 0550-export.js |
| exprForm | 37105 | 1 | — | 0550-export.js |
| histKeyExpr | 37106 | 1 | — | 0550-export.js |
| histFromComma | 37108 | 7 | — | 0550-export.js |
| histFromFile | 37119 | 6 | — | 0550-export.js |
| histExprFromFile | 37128 | 4 | — | 0550-export.js |
| histMinute | 37134 | 1 | — | 0550-export.js |
| histFileSame | 37147 | 23 | — | 0550-export.js |
| histAnswerKey | 37173 | 6 | — | 0550-export.js |
| histSameLine | 37182 | 2 | — | 0550-export.js |
| renumberRead | 37188 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37203 | 6 | — | 0550-export.js |
| parseHistoryFile | 37210 | 94 | — | 0550-export.js |
| histCsvKey | 37329 | 1 | — | 0550-export.js |
| readHistoryFile | 37338 | 85 | histPinned | 0550-export.js |
| historyFileText | 37427 | 1 | — | 0550-export.js |
| exportHistory | 37430 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37461 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37466 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37474 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37484 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37490 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37499 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37517 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37547 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37570 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37577 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37614 | 7 | — | 0570-back-pause.js |
| resetKeys | 37625 | 5 | — | 0570-back-pause.js |
| resetSheet | 37630 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37655 | 12 | — | 0570-back-pause.js |
| undoReady | 37669 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37673 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37675 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37678 | 7 | — | 0570-back-pause.js |
| resetAll | 37685 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37715 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37724 | 23 | — | 0570-back-pause.js |
| defsOf | 37747 | 1 | — | 0570-back-pause.js |
| namesGone | 37749 | 10 | — | 0570-back-pause.js |
| putBackLater | 37762 | 7 | — | 0570-back-pause.js |
| lostSheet | 37771 | 10 | — | 0570-back-pause.js |
| resetUndo | 37781 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37842 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37851 | 4 | — | 0570-back-pause.js |
| plainObj | 37855 | 1 | — | 0570-back-pause.js |
| keptInner | 37857 | 1 | — | 0570-back-pause.js |
| nameOk | 37859 | 1 | — | 0570-back-pause.js |
| textOk | 37860 | 1 | — | 0570-back-pause.js |
| defVarOk | 37861 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37862 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37865 | 2 | — | 0570-back-pause.js |
| backupValue | 37868 | 57 | — | 0570-back-pause.js |
| backupCheck | 37928 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37977 | 4 | — | 0570-back-pause.js |
| utf8Size | 38002 | 10 | — | 0570-back-pause.js |
| megabytes | 38012 | 1 | — | 0570-back-pause.js |
| groupedInt | 38013 | 1 | — | 0570-back-pause.js |
| backupOver | 38015 | 35 | — | 0570-back-pause.js |
| backupData | 38051 | 24 | — | 0570-back-pause.js |
| backupExport | 38075 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38112 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38126 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38144 | 13 | — | 0570-back-pause.js |
| backupArrived | 38158 | 7 | — | 0570-back-pause.js |
| backupSheet | 38166 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38196 | 1 | — | 0570-back-pause.js |
| defineEach | 38198 | 13 | — | 0570-back-pause.js |
| backupApply | 38211 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38262 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38263 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38296 | 3 | — | 0580-boot.js |
| activeSkin | 38299 | 1 | — | 0580-boot.js |
| skinFace | 38301 | 6 | — | 0580-boot.js |
| openSettingAt | 38308 | 8 | — | 0580-boot.js |
| openThemes | 38317 | 5 | — | 0580-boot.js |
| closeSkinTip | 38327 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38328 | 21 | skinTip | 0580-boot.js |
| tellBars | 38352 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38362 | 7 | — | 0580-boot.js |
| addKeyHint | 38370 | 4 | — | 0580-boot.js |
| syncKeyHints | 38374 | 6 | — | 0580-boot.js |
| fitKeyHints | 38382 | 13 | — | 0580-boot.js |
| applyTheme | 38396 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38427 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38452 | 19 | — | 0580-boot.js |
| chooseLanguage | 38474 | 5 | — | 0580-boot.js |
| langAutoLabel | 38480 | 5 | — | 0580-boot.js |
| langAutoNote | 38485 | 1 | — | 0580-boot.js |
| setLanguage | 38486 | 25 | — | 0580-boot.js |
| boot | 38535 | 29 | — | 0580-boot.js |
| startupMark | 38569 | 8 | — | 0580-boot.js |
| startEngine | 38577 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
