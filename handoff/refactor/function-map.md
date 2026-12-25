# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,530、ページの関数の一番上の関数 1,750、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24281 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32426 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31453 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25697 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5502 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24025 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33182 | 246 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29150 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27139 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14383 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35968 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17733 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26352 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23110 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9386 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34272 | 189 | tools | 0480-tools-1.js |
| build3d | 20418 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22103 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21188 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17956 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22902 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11807 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31053 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27508 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17212 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34011 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17476 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18520 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4939 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15086 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11976 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29387 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11128 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27689 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8502 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27802 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31326 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 56 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13124 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38157 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5431 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5431 | 3 | 2 | commit, commitWork |
| skinTip | 38222 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5431 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12465 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13124 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36860 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28576 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36374 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5431 | 2 | 1 | commitWork |
| flashTimer | 5795 | 2 | 1 | flashRecorded |
| iRad | 15492 | 2 | 1 | computeCurveSolid |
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
| addPrefixed | 12745 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12753 | 7 | — | 0170-catalogs.js |
| catName | 12801 | 1 | — | 0170-catalogs.js |
| openCatalog | 12963 | 68 | — | 0170-catalogs.js |
| localName | 13036 | 8 | — | 0170-catalogs.js |
| catalogRow | 13044 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13084 | 6 | — | 0170-catalogs.js |
| argSep | 13092 | 1 | — | 0170-catalogs.js |
| syntaxText | 13093 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13104 | 4 | — | 0170-catalogs.js |
| useItem | 13108 | 5 | — | 0170-catalogs.js |
| unitText | 13151 | 5 | — | 0170-catalogs.js |
| loadSugData | 13156 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13163 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13191 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13207 | 15 | — | 0170-catalogs.js |
| unitsIn | 13224 | 14 | — | 0170-catalogs.js |
| unitNote | 13238 | 1 | — | 0170-catalogs.js |
| conversionChips | 13277 | 13 | — | 0170-catalogs.js |
| nameChips | 13292 | 40 | — | 0170-catalogs.js |
| unitCategory | 13333 | 4 | — | 0170-catalogs.js |
| showSuggest | 13337 | 11 | — | 0170-catalogs.js |
| applySuggest | 13349 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13376 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13418 | 62 | — | 0170-catalogs.js |
| argContext | 13486 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13504 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13541 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13573 | 1 | — | 0180-plot.js |
| topParts | 13575 | 12 | — | 0180-plot.js |
| topEquals | 13588 | 9 | — | 0180-plot.js |
| polarText | 13598 | 1 | — | 0180-plot.js |
| lineItems | 13600 | 28 | — | 0180-plot.js |
| equal2dKey | 13632 | 1 | — | 0180-plot.js |
| equal2dFor | 13633 | 9 | — | 0180-plot.js |
| plotItems | 13642 | 7 | — | 0180-plot.js |
| itemDefines | 13652 | 1 | — | 0180-plot.js |
| boxKind | 13667 | 1 | — | 0180-plot.js |
| tRange | 13669 | 1 | — | 0180-plot.js |
| sampleCurve | 13671 | 28 | — | 0180-plot.js |
| marchCells | 13701 | 48 | — | 0180-plot.js |
| gridAxis | 13749 | 1 | — | 0180-plot.js |
| computeImplicit | 13751 | 50 | — | 0180-plot.js |
| implicitWindow | 13802 | 8 | — | 0180-plot.js |
| shownExpr | 13813 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13825 | 1 | — | 0190-sliders.js |
| fkLetters | 13828 | 4 | — | 0190-sliders.js |
| sliderLetters | 13832 | 10 | — | 0190-sliders.js |
| withSliders | 13843 | 4 | — | 0190-sliders.js |
| sliderOf | 13850 | 9 | — | 0190-sliders.js |
| sliderSet | 13859 | 5 | — | 0190-sliders.js |
| sliderValues | 13864 | 5 | — | 0190-sliders.js |
| sliderShown | 13869 | 1 | — | 0190-sliders.js |
| sliderBox | 13872 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14000 | 22 | — | 0190-sliders.js |
| sliderGif | 14024 | 39 | — | 0190-sliders.js |
| frameWithBand | 14064 | 12 | — | 0190-sliders.js |
| closedCurve | 14078 | 6 | — | 0190-sliders.js |
| selfCrossings | 14090 | 35 | — | 0190-sliders.js |
| crossesItself | 14125 | 40 | — | 0190-sliders.js |
| polarCover | 14174 | 42 | — | 0190-sliders.js |
| overlapShare | 14216 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14256 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14287 | 1 | — | 0190-sliders.js |
| curveValue | 14288 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14309 | 23 | — | 0190-sliders.js |
| computeCurves | 14332 | 12 | — | 0190-sliders.js |
| curvesBox | 14345 | 8 | — | 0190-sliders.js |
| drawCurves | 14353 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14373 | 10 | — | 0190-sliders.js |
| openPlot | 14383 | 212 | — | 0190-sliders.js |
| openPlotWith | 14603 | 30 | — | 0190-sliders.js |
| askEngine | 14638 | 4 | — | 0190-sliders.js |
| askNumber | 14647 | 4 | — | 0190-sliders.js |
| askText | 14653 | 1 | — | 0190-sliders.js |
| withoutC | 14657 | 8 | — | 0190-sliders.js |
| applyPending | 14666 | 45 | — | 0190-sliders.js |
| compute | 14711 | 98 | — | 0190-sliders.js |
| autoView | 14809 | 50 | — | 0190-sliders.js |
| ctlRoom | 14860 | 4 | — | 0190-sliders.js |
| withoutRoom | 14865 | 5 | — | 0190-sliders.js |
| gifRoom | 14871 | 5 | — | 0190-sliders.js |
| niceStep | 14876 | 6 | — | 0190-sliders.js |
| fmt | 14883 | 7 | — | 0190-sliders.js |
| gridValues | 14892 | 8 | — | 0190-sliders.js |
| viewOk | 14901 | 4 | — | 0190-sliders.js |
| draw | 14905 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15016 | 27 | — | 0190-sliders.js |
| shortValue | 15045 | 10 | — | 0190-sliders.js |
| zoom | 15055 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15086 | 134 | — | 0190-sliders.js |
| showPoint | 15220 | 22 | — | 0190-sliders.js |
| setItems | 15243 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15275 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15323 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15324 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15329 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15345 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15349 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15350 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15365 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15394 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15404 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15429 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15490 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15495 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15496 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15502 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15513 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15524 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15534 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15560 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15578 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15602 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15614 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15623 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15626 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15628 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15636 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15656 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15679 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15687 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15689 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15703 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15729 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15731 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15737 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15752 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15762 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15782 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15805 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15811 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15818 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15840 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15871 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15877 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15887 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15919 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15939 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15941 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15951 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15969 | 7 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15978 | 13 | — | 0220-only-where-the-functions.js |
| intersectParts | 15994 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16006 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16019 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16021 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16026 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16032 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16033 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16035 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16036 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16043 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16053 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16061 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16113 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16118 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16126 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16141 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16173 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16241 | 62 | — | 0230-area.js |
| syncAreaBox | 16304 | 8 | — | 0230-area.js |
| setAreaOpen | 16314 | 11 | — | 0230-area.js |
| revToggled | 16327 | 11 | — | 0230-area.js |
| revFailed | 16346 | 6 | — | 0230-area.js |
| revLit | 16352 | 1 | — | 0230-area.js |
| revTo3d | 16353 | 25 | — | 0230-area.js |
| revHint | 16380 | 13 | — | 0230-area.js |
| revReady | 16395 | 7 | — | 0230-area.js |
| buildShapes | 16406 | 27 | — | 0230-area.js |
| buildShapes2d | 16433 | 1 | — | 0230-area.js |
| drawShape2d | 16436 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16448 | 23 | — | 0230-area.js |
| areaG | 16471 | 1 | — | 0230-area.js |
| areaTyped | 16475 | 1 | — | 0230-area.js |
| areaPairChanged | 16476 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16548 | 16 | — | 0230-area.js |
| findCrossings | 16568 | 44 | — | 0230-area.js |
| crossingsOver | 16615 | 12 | — | 0230-area.js |
| niceNumber | 16629 | 14 | — | 0230-area.js |
| short | 16643 | 1 | — | 0230-area.js |
| splitRoots | 16645 | 8 | — | 0230-area.js |
| computeArea | 16656 | 11 | — | 0230-area.js |
| areaNotDrawn | 16668 | 10 | — | 0230-area.js |
| areaKey | 16679 | 4 | — | 0230-area.js |
| showAreaMode | 16683 | 7 | — | 0230-area.js |
| setAreaMode | 16690 | 11 | — | 0230-area.js |
| revealArea | 16702 | 9 | — | 0230-area.js |
| computeAreaOnly | 16712 | 95 | — | 0230-area.js |
| seriesY | 16809 | 11 | — | 0230-area.js |
| drawArea | 16820 | 88 | — | 0230-area.js |
| fmtK | 16909 | 5 | — | 0230-area.js |
| revState | 16915 | 4 | — | 0230-area.js |
| revUndoable | 16919 | 12 | — | 0230-area.js |
| revRestore | 16931 | 7 | — | 0230-area.js |
| revOpen | 16939 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16958 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16959 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16961 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16966 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16978 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16981 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 16994 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17009 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17058 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17065 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17072 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17083 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17106 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17127 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17141 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17151 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17155 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17210 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17212 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17358 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17385 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17476 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17622 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17654 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17667 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17683 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17684 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17686 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17698 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17711 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17718 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17722 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17733 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17939 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17956 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18122 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18140 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18143 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18167 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18187 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18194 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18219 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18232 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18298 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18411 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18446 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18459 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18489 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18511 | 1 | — | 0260-volume.js |
| shapeTo3d | 18513 | 7 | — | 0260-volume.js |
| buildVolume3d | 18520 | 143 | — | 0260-volume.js |
| volumeAuto | 18665 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18677 | 6 | — | 0260-volume.js |
| drawSphere | 18685 | 26 | — | 0260-volume.js |
| clearVolume | 18712 | 8 | — | 0260-volume.js |
| setVolumeShade | 18722 | 15 | — | 0260-volume.js |
| solidNow | 18745 | 7 | — | 0260-volume.js |
| showSolidValues | 18752 | 17 | — | 0260-volume.js |
| solidRefresh | 18770 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18775 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18782 | 30 | — | 0260-volume.js |
| volumeSetup | 18813 | 10 | — | 0260-volume.js |
| realRegion | 18833 | 10 | — | 0260-volume.js |
| findRealRegion | 18843 | 58 | — | 0260-volume.js |
| signChanges | 18902 | 9 | — | 0260-volume.js |
| polar | 18911 | 1 | — | 0260-volume.js |
| regionExpr | 18914 | 6 | — | 0260-volume.js |
| regionNumeric | 18922 | 10 | — | 0260-volume.js |
| regionDigits | 18933 | 1 | — | 0260-volume.js |
| regionExact | 18939 | 1 | — | 0260-volume.js |
| regionIntegral | 18942 | 8 | — | 0260-volume.js |
| aboutValue | 18951 | 1 | — | 0260-volume.js |
| computeVolume | 18954 | 32 | — | 0260-volume.js |
| encOffer | 18989 | 9 | — | 0260-volume.js |
| computeSurface | 19000 | 71 | — | 0260-volume.js |
| encD | 19094 | 1 | — | 0260-volume.js |
| encGrid | 19096 | 5 | — | 0260-volume.js |
| encParts | 19102 | 22 | — | 0260-volume.js |
| encEdge | 19126 | 14 | — | 0260-volume.js |
| nearSimples | 19141 | 12 | — | 0260-volume.js |
| nearSimple | 19153 | 1 | — | 0260-volume.js |
| shiftSq | 19155 | 1 | — | 0260-volume.js |
| encValues | 19157 | 1 | — | 0260-volume.js |
| encRound | 19159 | 39 | — | 0260-volume.js |
| encRect | 19200 | 33 | — | 0260-volume.js |
| encSum | 19235 | 28 | — | 0260-volume.js |
| encNumeric | 19265 | 6 | — | 0260-volume.js |
| encText | 19272 | 12 | — | 0260-volume.js |
| encExpr | 19286 | 13 | — | 0260-volume.js |
| encIntegral | 19301 | 20 | — | 0260-volume.js |
| encRegion | 19324 | 34 | — | 0260-volume.js |
| computeEnclosed | 19359 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19449 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19450 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19463 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19475 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19496 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19498 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19598 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19671 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19688 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19688 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19690 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19698 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19713 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19721 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19727 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19762 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19772 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19784 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19868 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19874 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19883 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19962 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19964 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19973 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 19998 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20029 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20095 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20115 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20128 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20139 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20140 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20146 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20204 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20205 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20205 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20206 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20207 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20208 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20209 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20246 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20260 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20261 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20267 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20291 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20300 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20335 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20342 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20345 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20352 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20370 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20377 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20405 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20412 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20417 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20418 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20606 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20619 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20669 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20677 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20693 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20727 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20745 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20746 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20753 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20759 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20771 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20776 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20791 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20810 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20831 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20881 | 10 | — | 0290-3d-plot-1.js |
| labText | 20892 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20895 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20896 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20907 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20922 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20927 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20946 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20961 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 20990 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 20992 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 20994 | 1 | — | 0290-3d-plot-1.js |
| digits | 20996 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21006 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21010 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21017 | 29 | — | 0290-3d-plot-1.js |
| digText | 21047 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21056 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21058 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21060 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21064 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21076 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21156 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21165 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21181 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21188 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21361 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21388 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21417 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21438 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21450 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21463 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21476 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21534 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21537 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21566 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21644 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21675 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21716 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21761 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21768 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21774 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21783 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21788 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21794 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21795 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21796 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21800 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21801 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21802 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21810 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21862 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21886 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21943 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21973 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22006 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22030 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22037 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22096 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22103 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22314 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22333 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22376 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22379 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22380 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22382 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22386 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22392 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22507 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22556 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22576 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22711 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22724 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22781 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22902 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23067 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23110 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23311 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23332 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23334 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23345 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23364 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23395 | 1 | — | 0310-3d-plot-3.js |
| pp | 23397 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23400 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23407 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23417 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23424 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23462 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23502 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23510 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23517 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23547 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23549 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23556 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23573 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23587 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23662 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23777 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23847 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23876 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23929 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23954 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24013 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24025 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24277 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24281 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25068 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25081 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25102 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25133 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25353 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25354 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25356 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25365 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25366 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25368 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25371 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25372 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25378 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25389 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25390 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25403 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25436 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25450 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25470 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25493 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25517 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25537 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25554 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25559 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25565 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25579 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25580 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25597 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25623 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25634 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25658 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25671 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25697 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26237 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26243 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26245 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26264 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26322 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26326 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26332 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26340 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26352 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26554 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26616 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26619 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26622 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26623 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26624 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26650 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26657 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26669 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26678 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26698 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26721 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26727 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26731 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26750 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26788 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26832 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26866 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26868 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26869 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26875 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26877 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26889 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26902 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26914 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26925 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26944 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26957 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26979 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26986 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 26998 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27003 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27048 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27076 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27091 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27139 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27359 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27384 | 14 | — | 0380-user-definitions.js |
| noteNames | 27399 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27418 | 8 | — | 0380-user-definitions.js |
| noArgument | 27427 | 1 | — | 0380-user-definitions.js |
| savedForm | 27429 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27434 | 30 | — | 0380-user-definitions.js |
| renameDef | 27468 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27479 | 5 | — | 0380-user-definitions.js |
| defsNow | 27485 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27491 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27507 | 1 | — | 0380-user-definitions.js |
| openDefs | 27508 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27663 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27671 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27690 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27718 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27728 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27729 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27738 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27749 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27759 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27803 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27824 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27836 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27849 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27862 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27863 | 28 | — | 0400-history-search-selection.js |
| selKey | 27896 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27897 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27921 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27946 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27954 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27983 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 27991 | 12 | — | 0400-history-search-selection.js |
| selMore | 28003 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28076 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28081 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28093 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28094 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28110 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28119 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28149 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28163 | 7 | — | 0410-memory-keys.js |
| showMemory | 28170 | 10 | — | 0410-memory-keys.js |
| memOp | 28186 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28205 | 1 | — | 0410-memory-keys.js |
| memRecall | 28214 | 3 | — | 0410-memory-keys.js |
| memAdd | 28219 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 28288 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28305 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28310 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28327 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28337 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 28343 | 5 | — | 0420-what-is-new.js |
| closeNews | 28350 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28351 | 41 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28407 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28430 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28431 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28434 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28445 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28447 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28476 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28486 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28491 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28500 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28550 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28552 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28568 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28577 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28586 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28604 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28626 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28644 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28653 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28670 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28673 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28679 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28688 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28698 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28709 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28734 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28738 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28745 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28766 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28767 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28781 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28787 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28793 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28808 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28912 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28919 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28947 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28953 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28962 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28969 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28976 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28978 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28984 | 3 | — | 0440-everyday-calculations.js |
| decShown | 28989 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 28994 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 28995 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 28996 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29005 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29010 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29021 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29028 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29052 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29055 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29072 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29103 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29110 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29113 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29116 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29120 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29131 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29150 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29372 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29390 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29392 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29400 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29403 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29412 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29419 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29426 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29454 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29455 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29459 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29471 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29485 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29547 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29580 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29668 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29681 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29718 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29720 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29722 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29725 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29732 | 1 | — | 0440-everyday-calculations.js |
| grown | 29735 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29737 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29816 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29818 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29857 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29864 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29866 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29867 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29869 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29869 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29871 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29873 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29876 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29880 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29882 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29888 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29901 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29905 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29906 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29910 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29969 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29979 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 29989 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30087 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30161 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30210 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30287 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30331 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30341 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30400 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30407 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30409 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30429 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30430 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30431 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30433 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30436 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30437 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30483 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30498 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30502 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30508 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30514 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelAsk | 30563 | 4 | — | 0450-conversion.js |
| fuelTo | 30567 | 1 | — | 0450-conversion.js |
| fuelFrom | 30568 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 30571 | 6 | — | 0450-conversion.js |
| unitKind | 30581 | 1 | — | 0450-conversion.js |
| convUnits | 30584 | 1 | — | 0450-conversion.js |
| unitShort | 30586 | 1 | — | 0450-conversion.js |
| unitName | 30588 | 1 | — | 0450-conversion.js |
| unitMeasures | 30590 | 1 | — | 0450-conversion.js |
| unitKindName | 30591 | 1 | — | 0450-conversion.js |
| unitGroup | 30593 | 1 | — | 0450-conversion.js |
| unitBeside | 30595 | 4 | — | 0450-conversion.js |
| plainText | 30605 | 1 | — | 0450-conversion.js |
| currencyPlaces | 30607 | 6 | — | 0450-conversion.js |
| currencySign | 30614 | 4 | — | 0450-conversion.js |
| unitFlag | 30619 | 1 | — | 0450-conversion.js |
| usualUnits | 30621 | 2 | — | 0450-conversion.js |
| lastUnits | 30624 | 1 | — | 0450-conversion.js |
| unitParts | 30626 | 12 | — | 0450-conversion.js |
| unitFind | 30639 | 13 | — | 0450-conversion.js |
| pickUnit | 30653 | 33 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30696 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30698 | 5 | — | 0460-statistics-1.js |
| statNum | 30704 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30719 | 5 | — | 0460-statistics-1.js |
| statVal | 30728 | 4 | — | 0460-statistics-1.js |
| statPlain | 30740 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30751 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30763 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30775 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30788 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30795 | 4 | — | 0460-statistics-1.js |
| statMedian | 30805 | 1 | — | 0460-statistics-1.js |
| statSum | 30809 | 5 | — | 0460-statistics-1.js |
| statOne | 30815 | 17 | — | 0460-statistics-1.js |
| allSame | 30835 | 1 | — | 0460-statistics-1.js |
| statLine | 30838 | 17 | — | 0460-statistics-1.js |
| statR2 | 30857 | 10 | — | 0460-statistics-1.js |
| statModels | 30868 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30985 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30999 | 1 | — | 0460-statistics-1.js |
| notePut | 31000 | 1 | — | 0460-statistics-1.js |
| noteSum | 31001 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31002 | 21 | — | 0460-statistics-1.js |
| slipKey | 31051 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31053 | 155 | — | 0460-statistics-1.js |
| importDecode | 31223 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31240 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31261 | 7 | — | 0460-statistics-1.js |
| importParse | 31269 | 33 | — | 0460-statistics-1.js |
| importFailText | 31302 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31313 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31328 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31403 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31427 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31433 | 2 | — | 0460-statistics-1.js |
| noteWord | 31437 | 1 | — | 0460-statistics-1.js |
| noteUses | 31439 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31453 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32131 | 9 | — | 0460-statistics-1.js |
| DISTS | 32141 | 7 | — | 0460-statistics-1.js |
| distCheck | 32150 | 7 | — | 0460-statistics-1.js |
| distPdf | 32158 | 14 | — | 0460-statistics-1.js |
| distMoments | 32193 | 7 | — | 0470-statistics-2.js |
| distRange | 32200 | 8 | — | 0470-statistics-2.js |
| distExpr | 32214 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32231 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32274 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32302 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32318 | 8 | — | 0470-statistics-2.js |
| tickNum | 32326 | 1 | — | 0470-statistics-2.js |
| binStep | 32330 | 10 | — | 0470-statistics-2.js |
| statPoly | 32341 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32362 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32364 | 1 | — | 0470-statistics-2.js |
| statsNow | 32370 | 1 | — | 0470-statistics-2.js |
| statsWith | 32377 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32389 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32412 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32426 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 33168 | 5 | — | 0470-statistics-2.js |
| convertPane | 33175 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33182 | 246 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33634 | 1 | — | 0480-tools-1.js |
| toolMatches | 33635 | 6 | — | 0480-tools-1.js |
| toolTexts | 33646 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33659 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33668 | 4 | — | 0480-tools-1.js |
| toolMoment | 33677 | 1 | — | 0480-tools-1.js |
| toolCopy | 33678 | 1 | — | 0480-tools-1.js |
| toolKeep | 33679 | 1 | — | 0480-tools-1.js |
| toolMemo | 33681 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33682 | 1 | — | 0480-tools-1.js |
| itApi | 33683 | 8 | — | 0480-tools-1.js |
| loadCAD | 33692 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33698 | 4 | — | 0480-tools-1.js |
| cadApi | 33702 | 12 | — | 0480-tools-1.js |
| openCAD | 33714 | 4 | — | 0480-tools-1.js |
| pickCad | 33720 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33745 | 8 | — | 0480-tools-1.js |
| cadArrived | 33753 | 26 | — | 0480-tools-1.js |
| loadAR | 33780 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33783 | 4 | — | 0480-tools-1.js |
| arApi | 33789 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33796 | 3 | — | 0480-tools-1.js |
| loadTech | 33802 | 4 | — | 0480-tools-1.js |
| jsonOf | 33806 | 1 | — | 0480-tools-1.js |
| techApi | 33807 | 23 | — | 0480-tools-1.js |
| openTech | 33830 | 3 | — | 0480-tools-1.js |
| openToolLine | 33834 | 1 | — | 0480-tools-1.js |
| itKindOf | 33839 | 15 | — | 0480-tools-1.js |
| itWork | 33854 | 4 | — | 0480-tools-1.js |
| itPreview | 33859 | 8 | — | 0480-tools-1.js |
| itCommit | 33868 | 11 | — | 0480-tools-1.js |
| updateItBand | 33882 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33898 | 3 | — | 0480-tools-1.js |
| useTool | 33901 | 11 | — | 0480-tools-1.js |
| toolRow | 33912 | 5 | — | 0480-tools-1.js |
| openTools | 33917 | 57 | — | 0480-tools-1.js |
| PH_CATS | 33983 | 2 | — | 0480-tools-1.js |
| PV | 33986 | 23 | — | 0480-tools-1.js |
| PHYS | 34011 | 144 | — | 0480-tools-1.js |
| sigDigits | 34156 | 8 | — | 0480-tools-1.js |
| sigRound | 34166 | 13 | — | 0480-tools-1.js |
| unitShow | 34180 | 1 | — | 0480-tools-1.js |
| supNum | 34181 | 1 | — | 0480-tools-1.js |
| unitDim | 34184 | 8 | — | 0480-tools-1.js |
| closedExpr | 34195 | 1 | — | 0480-tools-1.js |
| physValue | 34196 | 16 | — | 0480-tools-1.js |
| physParse | 34213 | 6 | — | 0480-tools-1.js |
| physSolve | 34225 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34272 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34469 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34470 | 1 | — | 0480-tools-1.js |
| prRng | 34473 | 5 | — | 0480-tools-1.js |
| prGcd | 34478 | 1 | — | 0480-tools-1.js |
| prQ | 34479 | 1 | — | 0480-tools-1.js |
| prQtext | 34480 | 1 | — | 0480-tools-1.js |
| prPoly | 34483 | 9 | — | 0480-tools-1.js |
| prMake | 34493 | 75 | — | 0480-tools-1.js |
| prSteps | 34569 | 1 | — | 0480-tools-1.js |
| prAsk | 34570 | 6 | — | 0480-tools-1.js |
| prAnswer | 34577 | 8 | — | 0480-tools-1.js |
| prParts | 34586 | 7 | — | 0480-tools-1.js |
| prJudge | 34594 | 23 | — | 0480-tools-1.js |
| prHint | 34618 | 11 | — | 0480-tools-1.js |
| prRedo | 34629 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34630 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34631 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34635 | 2 | — | 0480-tools-1.js |
| prIsIT | 34637 | 1 | — | 0480-tools-1.js |
| prSub | 34638 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34639 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34640 | 76 | — | 0480-tools-1.js |
| prAskIT | 34716 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34742 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34754 | 18 | — | 0480-tools-1.js |
| prHintIT | 34773 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34801 | 32 | — | 0480-tools-1.js |
| itGoName | 34949 | 6 | — | 0490-tools-2.js |
| itGo | 34955 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34960 | 23 | — | 0490-tools-2.js |
| openITIndex | 34983 | 12 | — | 0490-tools-2.js |
| prPrintPage | 34997 | 13 | — | 0490-tools-2.js |
| prPrint | 35010 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35020 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35130 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35214 | 1 | — | 0490-tools-2.js |
| cardOf | 35223 | 1 | — | 0490-tools-2.js |
| levelName | 35224 | 1 | — | 0490-tools-2.js |
| openLearn | 35225 | 30 | — | 0490-tools-2.js |
| cardGraph | 35256 | 37 | — | 0490-tools-2.js |
| cardExample | 35297 | 18 | — | 0490-tools-2.js |
| cardSection | 35315 | 1 | — | 0490-tools-2.js |
| symLearned | 35332 | 1 | — | 0490-tools-2.js |
| symDictInto | 35333 | 25 | — | 0490-tools-2.js |
| symExample | 35362 | 7 | — | 0490-tools-2.js |
| symSlider | 35370 | 28 | — | 0490-tools-2.js |
| openSymCard | 35399 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35426 | 33 | — | 0490-tools-2.js |
| openCard | 35460 | 34 | — | 0490-tools-2.js |
| autoArgs | 35495 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35496 | 27 | — | 0490-tools-2.js |
| keyWhere | 35527 | 8 | — | 0490-tools-2.js |
| howShown | 35535 | 1 | — | 0490-tools-2.js |
| howGo | 35536 | 1 | — | 0490-tools-2.js |
| howRow | 35537 | 9 | — | 0490-tools-2.js |
| cardForLine | 35547 | 24 | — | 0490-tools-2.js |
| cardKeys | 35572 | 1 | — | 0490-tools-2.js |
| cardHow | 35577 | 7 | — | 0490-tools-2.js |
| lsE | 35585 | 1 | — | 0490-tools-2.js |
| lsS | 35586 | 1 | — | 0490-tools-2.js |
| ownText | 35588 | 1 | — | 0490-tools-2.js |
| lessonFill | 35599 | 10 | — | 0490-tools-2.js |
| prHow | 35611 | 1 | — | 0490-tools-2.js |
| unitSheet | 35614 | 10 | — | 0490-tools-2.js |
| newestLine | 35627 | 1 | — | 0490-tools-2.js |
| openToolId | 35628 | 1 | — | 0490-tools-2.js |
| open3dTry | 35629 | 7 | — | 0490-tools-2.js |
| needLine | 35636 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35637 | 36 | — | 0490-tools-2.js |
| openAppCard | 35673 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35692 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35697 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35705 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35717 | 8 | — | 0500-lists.js |
| openLists | 35725 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35749 | 2 | — | 0510-result-actions.js |
| copyActs | 35751 | 1 | — | 0510-result-actions.js |
| valueSheet | 35752 | 6 | — | 0510-result-actions.js |
| resultSheet | 35766 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35779 | 7 | — | 0510-result-actions.js |
| keepResult | 35793 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35968 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36176 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36219 | 1 | — | 0520-settings.js |
| updateChips | 36220 | 12 | — | 0520-settings.js |
| fitBar | 36240 | 6 | — | 0520-settings.js |
| fitEntry | 36265 | 27 | — | 0520-settings.js |
| fieldInSight | 36294 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36304 | 10 | — | 0520-settings.js |
| precisionOther | 36315 | 6 | — | 0520-settings.js |
| cycle | 36321 | 7 | — | 0520-settings.js |
| quickNow | 36332 | 1 | — | 0520-settings.js |
| quickSheet | 36333 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36355 | 6 | — | 0520-settings.js |
| saveSettings | 36366 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36384 | 5 | — | 0530-about.js |
| shareApp | 36390 | 6 | — | 0530-about.js |
| sendFeedback | 36398 | 9 | — | 0530-about.js |
| openAbout | 36407 | 51 | — | 0530-about.js |
| loadLicenses | 36459 | 10 | — | 0530-about.js |
| openLicenses | 36469 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36498 | 1 | — | 0540-pro.js |
| proPrompt | 36504 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36541 | 5 | — | 0540-pro.js |
| openTerms | 36549 | 1 | — | 0540-pro.js |
| cautionLine | 36555 | 4 | — | 0540-pro.js |
| joinSentences | 36560 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36565 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36577 | 1 | — | 0540-pro.js |
| PRO_LINE | 36579 | 24 | — | 0540-pro.js |
| PRO_INFO | 36604 | 32 | — | 0540-pro.js |
| proFeatures | 36640 | 7 | — | 0540-pro.js |
| proIco | 36670 | 6 | — | 0540-pro.js |
| freeFeatures | 36677 | 6 | — | 0540-pro.js |
| openPro | 36683 | 7 | — | 0540-pro.js |
| proStrip | 36694 | 18 | — | 0540-pro.js |
| fillPro | 36712 | 78 | — | 0540-pro.js |
| buyPro | 36790 | 4 | — | 0540-pro.js |
| restorePro | 36794 | 5 | — | 0540-pro.js |
| proChanged | 36800 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36816 | 30 | — | 0550-export.js |
| plainNumber | 36851 | 4 | — | 0550-export.js |
| clearHistImport | 36863 | 4 | histImport | 0550-export.js |
| importHistory | 36867 | 6 | histImport | 0550-export.js |
| csvContext | 36888 | 6 | — | 0550-export.js |
| readContext | 36894 | 13 | — | 0550-export.js |
| mapSnapshot | 36907 | 1 | — | 0550-export.js |
| fitFormOk | 36912 | 1 | — | 0550-export.js |
| histArith | 36913 | 1 | — | 0550-export.js |
| histValueOk | 36914 | 1 | — | 0550-export.js |
| saysExact | 36917 | 1 | — | 0550-export.js |
| keptValueOk | 36918 | 1 | — | 0550-export.js |
| histDec | 36926 | 1 | — | 0550-export.js |
| histKindCell | 36934 | 1 | — | 0550-export.js |
| histValueCell | 36942 | 1 | — | 0550-export.js |
| histSolFits | 36945 | 9 | — | 0550-export.js |
| histValueFits | 36957 | 21 | — | 0550-export.js |
| histToolFromFile | 36982 | 15 | — | 0550-export.js |
| exprForm | 37001 | 1 | — | 0550-export.js |
| histKeyExpr | 37002 | 1 | — | 0550-export.js |
| histFromComma | 37004 | 7 | — | 0550-export.js |
| histFromFile | 37015 | 6 | — | 0550-export.js |
| histExprFromFile | 37024 | 4 | — | 0550-export.js |
| histMinute | 37030 | 1 | — | 0550-export.js |
| histFileSame | 37043 | 23 | — | 0550-export.js |
| histAnswerKey | 37069 | 6 | — | 0550-export.js |
| histSameLine | 37078 | 2 | — | 0550-export.js |
| renumberRead | 37084 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37099 | 6 | — | 0550-export.js |
| parseHistoryFile | 37106 | 94 | — | 0550-export.js |
| histCsvKey | 37225 | 1 | — | 0550-export.js |
| readHistoryFile | 37234 | 85 | histPinned | 0550-export.js |
| historyFileText | 37323 | 1 | — | 0550-export.js |
| exportHistory | 37326 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37357 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37362 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37370 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37380 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37386 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37395 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37413 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37443 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37466 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37473 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37510 | 7 | — | 0570-back-pause.js |
| resetKeys | 37521 | 5 | — | 0570-back-pause.js |
| resetSheet | 37526 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37551 | 12 | — | 0570-back-pause.js |
| undoReady | 37565 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37569 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37571 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37574 | 7 | — | 0570-back-pause.js |
| resetAll | 37581 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37611 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37620 | 23 | — | 0570-back-pause.js |
| defsOf | 37643 | 1 | — | 0570-back-pause.js |
| namesGone | 37645 | 10 | — | 0570-back-pause.js |
| putBackLater | 37658 | 7 | — | 0570-back-pause.js |
| lostSheet | 37667 | 10 | — | 0570-back-pause.js |
| resetUndo | 37677 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37738 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37747 | 4 | — | 0570-back-pause.js |
| plainObj | 37751 | 1 | — | 0570-back-pause.js |
| keptInner | 37753 | 1 | — | 0570-back-pause.js |
| nameOk | 37755 | 1 | — | 0570-back-pause.js |
| textOk | 37756 | 1 | — | 0570-back-pause.js |
| defVarOk | 37757 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37758 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37761 | 2 | — | 0570-back-pause.js |
| backupValue | 37764 | 57 | — | 0570-back-pause.js |
| backupCheck | 37824 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37873 | 4 | — | 0570-back-pause.js |
| utf8Size | 37898 | 10 | — | 0570-back-pause.js |
| megabytes | 37908 | 1 | — | 0570-back-pause.js |
| groupedInt | 37909 | 1 | — | 0570-back-pause.js |
| backupOver | 37911 | 35 | — | 0570-back-pause.js |
| backupData | 37947 | 24 | — | 0570-back-pause.js |
| backupExport | 37971 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38008 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38022 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38040 | 13 | — | 0570-back-pause.js |
| backupArrived | 38054 | 7 | — | 0570-back-pause.js |
| backupSheet | 38062 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38092 | 1 | — | 0570-back-pause.js |
| defineEach | 38094 | 13 | — | 0570-back-pause.js |
| backupApply | 38107 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38158 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38159 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38192 | 3 | — | 0580-boot.js |
| activeSkin | 38195 | 1 | — | 0580-boot.js |
| skinFace | 38197 | 6 | — | 0580-boot.js |
| openSettingAt | 38204 | 8 | — | 0580-boot.js |
| openThemes | 38213 | 5 | — | 0580-boot.js |
| closeSkinTip | 38223 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38224 | 21 | skinTip | 0580-boot.js |
| tellBars | 38248 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38258 | 7 | — | 0580-boot.js |
| addKeyHint | 38266 | 4 | — | 0580-boot.js |
| syncKeyHints | 38270 | 6 | — | 0580-boot.js |
| fitKeyHints | 38278 | 13 | — | 0580-boot.js |
| applyTheme | 38292 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38323 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38348 | 19 | — | 0580-boot.js |
| chooseLanguage | 38370 | 5 | — | 0580-boot.js |
| langAutoLabel | 38376 | 5 | — | 0580-boot.js |
| langAutoNote | 38381 | 1 | — | 0580-boot.js |
| setLanguage | 38382 | 25 | — | 0580-boot.js |
| boot | 38431 | 29 | — | 0580-boot.js |
| startupMark | 38465 | 8 | — | 0580-boot.js |
| startEngine | 38473 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
