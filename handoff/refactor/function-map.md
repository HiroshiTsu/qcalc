# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,562、ページの関数の一番上の関数 1,755、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24296 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32326 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31353 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25712 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5537 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24040 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33213 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29169 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27154 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14391 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36000 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17748 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26367 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23125 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9411 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34304 | 189 | tools | 0480-tools-1.js |
| build3d | 20433 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22118 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21203 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17971 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22917 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11832 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30953 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27523 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17227 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34043 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17491 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18535 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4944 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15094 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12001 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29406 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11153 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27704 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8527 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27817 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31226 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 57 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13143 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38189 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5466 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5466 | 3 | 2 | commit, commitWork |
| skinTip | 38254 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5466 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12490 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13143 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36892 | 1 | 2 | clearHistImport, importHistory |
| S | 859 | 81 | 1 | openSettings |
| NF | 923 | 45 | 1 | applyNumFmt |
| commaMode | 923 | 32 | 1 | applyNumFmt |
| engineReady | 3521 | 11 | 1 | startEngine |
| ansNos | 1655 | 10 | 1 | setAnsNos |
| PRO | 1200 | 6 | 1 | proChanged |
| keysFolded | 2359 | 6 | 1 | foldKeys |
| rpnKeys | 2270 | 5 | 1 | buildKeypad |
| dualKeys | 2315 | 5 | 1 | applyDualKeys |
| histTouching | 1838 | 4 | 1 | histTouchEnd |
| digitsSeen | 28595 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36406 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5466 | 2 | 1 | commitWork |
| flashTimer | 5830 | 2 | 1 | flashRecorded |
| iRad | 15500 | 2 | 1 | computeCurveSolid |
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
| targetDim | 5299 | 7 | — | 0100-giac-1.js |
| showUnitLine | 5319 | 25 | — | 0100-giac-1.js |
| showPreview | 5352 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5364 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5365 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5366 | 36 | — | 0100-giac-1.js |
| inchHint | 5405 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5419 | 1 | — | 0100-giac-1.js |
| symbolNote | 5422 | 21 | — | 0100-giac-1.js |
| inNote | 5444 | 4 | — | 0100-giac-1.js |
| inchNote | 5448 | 10 | — | 0100-giac-1.js |
| cutMessage | 5459 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5481 | 1 | — | 0100-giac-1.js |
| fieldStep | 5482 | 1 | — | 0100-giac-1.js |
| later | 5483 | 1 | — | 0100-giac-1.js |
| waits | 5484 | 1 | — | 0100-giac-1.js |
| commit | 5505 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5524 | 7 | — | 0100-giac-1.js |
| exactCame | 5534 | 3 | — | 0100-giac-1.js |
| commitWork | 5537 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5822 | 1 | — | 0100-giac-1.js |
| keptStale | 5823 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5827 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5831 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5841 | 12 | — | 0100-giac-1.js |
| keepLine | 5853 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5894 | 20 | — | 0100-giac-1.js |
| releaseKept | 5916 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5948 | 1 | — | 0100-giac-1.js |
| keptCut | 5955 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6006 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6031 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6059 | 16 | — | 0100-giac-1.js |
| definitionMade | 6075 | 27 | — | 0100-giac-1.js |
| setInput | 6102 | 12 | — | 0100-giac-1.js |
| hasAns | 6120 | 1 | — | 0110-giac-2.js |
| ansResolved | 6121 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6142 | 7 | — | 0110-giac-2.js |
| announce | 6174 | 7 | — | 0110-giac-2.js |
| formBoxes | 6207 | 1 | — | 0110-giac-2.js |
| cfRow | 6209 | 1 | — | 0110-giac-2.js |
| cfCol | 6210 | 1 | — | 0110-giac-2.js |
| cfOp | 6211 | 1 | — | 0110-giac-2.js |
| cfBig | 6212 | 1 | — | 0110-giac-2.js |
| cfT | 6213 | 1 | — | 0110-giac-2.js |
| cfLbl | 6214 | 1 | — | 0110-giac-2.js |
| textWidth | 6314 | 1 | — | 0110-giac-2.js |
| cfTeX | 6316 | 1 | — | 0110-giac-2.js |
| renderTeX | 6317 | 4 | — | 0110-giac-2.js |
| scanBox | 6325 | 11 | — | 0110-giac-2.js |
| boxText | 6337 | 5 | — | 0110-giac-2.js |
| asUnknown | 6345 | 5 | — | 0110-giac-2.js |
| formUnknown | 6353 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6355 | 9 | — | 0110-giac-2.js |
| formVar | 6365 | 5 | — | 0110-giac-2.js |
| formValue | 6370 | 10 | — | 0110-giac-2.js |
| eqNames | 6381 | 4 | — | 0110-giac-2.js |
| countEq | 6385 | 1 | — | 0110-giac-2.js |
| formProblems | 6387 | 36 | — | 0110-giac-2.js |
| formMissing | 6424 | 9 | — | 0110-giac-2.js |
| openForm | 6434 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6557 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6619 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6643 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6693 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6697 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6732 | 7 | — | 0110-giac-2.js |
| showCellPos | 6739 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6744 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6773 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6783 | 1 | — | 0110-giac-2.js |
| buildEquations | 6784 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6818 | 2 | — | 0110-giac-2.js |
| removeEquation | 6820 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6831 | 6 | — | 0110-giac-2.js |
| eqSide | 6838 | 5 | — | 0110-giac-2.js |
| solveExpr | 6843 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6857 | 4 | — | 0110-giac-2.js |
| closeForm | 6861 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6873 | 4 | — | 0110-giac-2.js |
| focusBox | 6880 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6889 | 11 | — | 0110-giac-2.js |
| formEnter | 6903 | 17 | — | 0110-giac-2.js |
| formChanged | 6920 | 68 | — | 0110-giac-2.js |
| revealResult | 6992 | 14 | — | 0110-giac-2.js |
| formInsert | 7007 | 17 | — | 0110-giac-2.js |
| formCalculate | 7024 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7057 | 8 | — | 0110-giac-2.js |
| formRestore | 7065 | 8 | — | 0110-giac-2.js |
| formRemember | 7074 | 19 | — | 0110-giac-2.js |
| keepDraft | 7096 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7101 | 5 | — | 0110-giac-2.js |
| formStep | 7107 | 14 | — | 0110-giac-2.js |
| formClear | 7121 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7132 | 23 | — | 0110-giac-2.js |
| matrixCells | 7156 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7166 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7179 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7195 | 1 | — | 0110-giac-2.js |
| pasteValue | 7198 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7206 | 10 | — | 0110-giac-2.js |
| pastedValues | 7217 | 12 | — | 0110-giac-2.js |
| pasteText | 7231 | 6 | — | 0110-giac-2.js |
| clipApi | 7240 | 1 | — | 0110-giac-2.js |
| clipShow | 7243 | 4 | — | 0110-giac-2.js |
| clipLook | 7247 | 8 | — | 0110-giac-2.js |
| clipPaste | 7255 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7268 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7335 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7344 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7373 | 27 | — | 0110-giac-2.js |
| parseBlock | 7400 | 17 | — | 0110-giac-2.js |
| formPaste | 7417 | 42 | — | 0110-giac-2.js |
| splitTop | 7461 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7472 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7515 | 9 | — | 0110-giac-2.js |
| hasX | 7530 | 1 | — | 0110-giac-2.js |
| r6 | 7531 | 1 | — | 0110-giac-2.js |
| eqVars | 7532 | 4 | — | 0110-giac-2.js |
| formGraphable | 7536 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7556 | 12 | — | 0110-giac-2.js |
| around | 7568 | 1 | — | 0110-giac-2.js |
| pairText | 7569 | 1 | — | 0110-giac-2.js |
| formGraph | 7570 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7654 | 11 | — | 0120-giac-3.js |
| plotSystem | 7666 | 15 | — | 0120-giac-3.js |
| matrixRows | 7692 | 15 | — | 0120-giac-3.js |
| graphRoute | 7707 | 39 | — | 0120-giac-3.js |
| graphOf | 7746 | 23 | — | 0120-giac-3.js |
| graphLabel | 7770 | 2 | — | 0120-giac-3.js |
| plottable | 7777 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7786 | 1 | — | 0120-giac-3.js |
| beforeClose | 7788 | 4 | — | 0120-giac-3.js |
| selectBox | 7794 | 17 | — | 0120-giac-3.js |
| firstPart | 7813 | 1 | — | 0120-giac-3.js |
| referenceParts | 7827 | 1 | — | 0120-giac-3.js |
| referenceText | 7828 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7829 | 1 | — | 0120-giac-3.js |
| lineRefs | 7831 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7832 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7859 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7881 | 1 | — | 0120-giac-3.js |
| refsPut | 7883 | 22 | — | 0120-giac-3.js |
| putAns | 7909 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7920 | 1 | — | 0120-giac-3.js |
| isOwnName | 7931 | 1 | — | 0120-giac-3.js |
| ansApart | 7932 | 1 | — | 0120-giac-3.js |
| ansFixed | 7933 | 12 | — | 0120-giac-3.js |
| ansNot | 7945 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7959 | 1 | — | 0120-giac-3.js |
| hasConstant | 7992 | 4 | — | 0120-giac-3.js |
| rowValue | 7997 | 9 | — | 0120-giac-3.js |
| insertText | 8010 | 1 | — | 0120-giac-3.js |
| wrapValue | 8011 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8014 | 7 | — | 0120-giac-3.js |
| roundHowText | 8022 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8028 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8034 | 1 | — | 0120-giac-3.js |
| sureZeros | 8039 | 5 | — | 0120-giac-3.js |
| farFrom | 8045 | 8 | — | 0120-giac-3.js |
| halfUlp | 8054 | 1 | — | 0120-giac-3.js |
| keptValue | 8062 | 10 | — | 0120-giac-3.js |
| applyUnc | 8074 | 1 | — | 0120-giac-3.js |
| settlePM | 8079 | 1 | — | 0120-giac-3.js |
| settleUnc | 8084 | 23 | — | 0120-giac-3.js |
| pmRight | 8124 | 1 | — | 0120-giac-3.js |
| lossKind | 8125 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8140 | 1 | — | 0120-giac-3.js |
| lossFound | 8144 | 18 | — | 0120-giac-3.js |
| settleLoss | 8164 | 35 | — | 0120-giac-3.js |
| lossPreview | 8201 | 6 | — | 0120-giac-3.js |
| decParts | 8209 | 1 | — | 0120-giac-3.js |
| sigDigits | 8211 | 1 | — | 0120-giac-3.js |
| roundSig | 8213 | 1 | — | 0120-giac-3.js |
| decAgree | 8215 | 1 | — | 0120-giac-3.js |
| curPrecision | 8217 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8221 | 1 | — | 0120-giac-3.js |
| ansBack | 8237 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8255 | 1 | — | 0120-giac-3.js |
| bigGet | 8261 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8264 | 1 | — | 0120-giac-3.js |
| bigTried | 8265 | 1 | — | 0120-giac-3.js |
| hpGet | 8266 | 1 | — | 0120-giac-3.js |
| selUnc | 8270 | 5 | — | 0120-giac-3.js |
| lineUsable | 8276 | 1 | — | 0120-giac-3.js |
| refApprox | 8278 | 7 | — | 0120-giac-3.js |
| refineRefs | 8289 | 36 | — | 0120-giac-3.js |
| askExact | 8331 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8339 | 10 | — | 0120-giac-3.js |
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
| openPlot | 14391 | 212 | — | 0190-sliders.js |
| openPlotWith | 14611 | 30 | — | 0190-sliders.js |
| askEngine | 14646 | 4 | — | 0190-sliders.js |
| askNumber | 14655 | 4 | — | 0190-sliders.js |
| askText | 14661 | 1 | — | 0190-sliders.js |
| withoutC | 14665 | 8 | — | 0190-sliders.js |
| applyPending | 14674 | 45 | — | 0190-sliders.js |
| compute | 14719 | 98 | — | 0190-sliders.js |
| autoView | 14817 | 50 | — | 0190-sliders.js |
| ctlRoom | 14868 | 4 | — | 0190-sliders.js |
| withoutRoom | 14873 | 5 | — | 0190-sliders.js |
| gifRoom | 14879 | 5 | — | 0190-sliders.js |
| niceStep | 14884 | 6 | — | 0190-sliders.js |
| fmt | 14891 | 7 | — | 0190-sliders.js |
| gridValues | 14900 | 8 | — | 0190-sliders.js |
| viewOk | 14909 | 4 | — | 0190-sliders.js |
| draw | 14913 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15024 | 27 | — | 0190-sliders.js |
| shortValue | 15053 | 10 | — | 0190-sliders.js |
| zoom | 15063 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15094 | 134 | — | 0190-sliders.js |
| showPoint | 15228 | 22 | — | 0190-sliders.js |
| setItems | 15251 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15283 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15331 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15332 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15337 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15353 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15357 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15358 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15373 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15402 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15412 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15437 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15498 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15503 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15504 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15506 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15510 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15521 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15532 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15542 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15568 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15586 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15610 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15622 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15631 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15634 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15636 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15644 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15664 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15687 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15695 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15697 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15711 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15737 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15739 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15745 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15760 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15768 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15770 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15790 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15813 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15819 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15826 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15848 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15879 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15885 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15895 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15927 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15947 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15949 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15959 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15977 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15985 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15992 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16009 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16021 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16034 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16036 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16041 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16047 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16048 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16050 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16051 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16058 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16068 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16076 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16128 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16133 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16141 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16156 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16188 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16256 | 62 | — | 0230-area.js |
| syncAreaBox | 16319 | 8 | — | 0230-area.js |
| setAreaOpen | 16329 | 11 | — | 0230-area.js |
| revToggled | 16342 | 11 | — | 0230-area.js |
| revFailed | 16361 | 6 | — | 0230-area.js |
| revLit | 16367 | 1 | — | 0230-area.js |
| revTo3d | 16368 | 25 | — | 0230-area.js |
| revHint | 16395 | 13 | — | 0230-area.js |
| revReady | 16410 | 7 | — | 0230-area.js |
| buildShapes | 16421 | 27 | — | 0230-area.js |
| buildShapes2d | 16448 | 1 | — | 0230-area.js |
| drawShape2d | 16451 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16463 | 23 | — | 0230-area.js |
| areaG | 16486 | 1 | — | 0230-area.js |
| areaTyped | 16490 | 1 | — | 0230-area.js |
| areaPairChanged | 16491 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16563 | 16 | — | 0230-area.js |
| findCrossings | 16583 | 44 | — | 0230-area.js |
| crossingsOver | 16630 | 12 | — | 0230-area.js |
| niceNumber | 16644 | 14 | — | 0230-area.js |
| short | 16658 | 1 | — | 0230-area.js |
| splitRoots | 16660 | 8 | — | 0230-area.js |
| computeArea | 16671 | 11 | — | 0230-area.js |
| areaNotDrawn | 16683 | 10 | — | 0230-area.js |
| areaKey | 16694 | 4 | — | 0230-area.js |
| showAreaMode | 16698 | 7 | — | 0230-area.js |
| setAreaMode | 16705 | 11 | — | 0230-area.js |
| revealArea | 16717 | 9 | — | 0230-area.js |
| computeAreaOnly | 16727 | 95 | — | 0230-area.js |
| seriesY | 16824 | 11 | — | 0230-area.js |
| drawArea | 16835 | 88 | — | 0230-area.js |
| fmtK | 16924 | 5 | — | 0230-area.js |
| revState | 16930 | 4 | — | 0230-area.js |
| revUndoable | 16934 | 12 | — | 0230-area.js |
| revRestore | 16946 | 7 | — | 0230-area.js |
| revOpen | 16954 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16973 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16974 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16976 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16981 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16993 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16996 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17009 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17024 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17073 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17080 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17087 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17098 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17121 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17142 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17156 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17166 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17170 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17225 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17227 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17373 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17400 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17491 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17637 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17669 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17682 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17698 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17699 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17701 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17713 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17726 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17733 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17737 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17748 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17954 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17971 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18137 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18155 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18158 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18182 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18202 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18209 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18234 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18247 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18313 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18426 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18461 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18474 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18504 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18526 | 1 | — | 0260-volume.js |
| shapeTo3d | 18528 | 7 | — | 0260-volume.js |
| buildVolume3d | 18535 | 143 | — | 0260-volume.js |
| volumeAuto | 18680 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18692 | 6 | — | 0260-volume.js |
| drawSphere | 18700 | 26 | — | 0260-volume.js |
| clearVolume | 18727 | 8 | — | 0260-volume.js |
| setVolumeShade | 18737 | 15 | — | 0260-volume.js |
| solidNow | 18760 | 7 | — | 0260-volume.js |
| showSolidValues | 18767 | 17 | — | 0260-volume.js |
| solidRefresh | 18785 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18790 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18797 | 30 | — | 0260-volume.js |
| volumeSetup | 18828 | 10 | — | 0260-volume.js |
| realRegion | 18848 | 10 | — | 0260-volume.js |
| findRealRegion | 18858 | 58 | — | 0260-volume.js |
| signChanges | 18917 | 9 | — | 0260-volume.js |
| polar | 18926 | 1 | — | 0260-volume.js |
| regionExpr | 18929 | 6 | — | 0260-volume.js |
| regionNumeric | 18937 | 10 | — | 0260-volume.js |
| regionDigits | 18948 | 1 | — | 0260-volume.js |
| regionExact | 18954 | 1 | — | 0260-volume.js |
| regionIntegral | 18957 | 8 | — | 0260-volume.js |
| aboutValue | 18966 | 1 | — | 0260-volume.js |
| computeVolume | 18969 | 32 | — | 0260-volume.js |
| encOffer | 19004 | 9 | — | 0260-volume.js |
| computeSurface | 19015 | 71 | — | 0260-volume.js |
| encD | 19109 | 1 | — | 0260-volume.js |
| encGrid | 19111 | 5 | — | 0260-volume.js |
| encParts | 19117 | 22 | — | 0260-volume.js |
| encEdge | 19141 | 14 | — | 0260-volume.js |
| nearSimples | 19156 | 12 | — | 0260-volume.js |
| nearSimple | 19168 | 1 | — | 0260-volume.js |
| shiftSq | 19170 | 1 | — | 0260-volume.js |
| encValues | 19172 | 1 | — | 0260-volume.js |
| encRound | 19174 | 39 | — | 0260-volume.js |
| encRect | 19215 | 33 | — | 0260-volume.js |
| encSum | 19250 | 28 | — | 0260-volume.js |
| encNumeric | 19280 | 6 | — | 0260-volume.js |
| encText | 19287 | 12 | — | 0260-volume.js |
| encExpr | 19301 | 13 | — | 0260-volume.js |
| encIntegral | 19316 | 20 | — | 0260-volume.js |
| encRegion | 19339 | 34 | — | 0260-volume.js |
| computeEnclosed | 19374 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19464 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19465 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19478 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19490 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19511 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19513 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19613 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19686 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19703 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19703 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19705 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19713 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19728 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19736 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19742 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19777 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19787 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19799 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19883 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19889 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19898 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19977 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19979 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19988 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20013 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20044 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20110 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20130 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20143 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20154 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20155 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20161 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20219 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20220 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20220 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20221 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20222 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20223 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20224 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20261 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20275 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20276 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20282 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20306 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20315 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20350 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20357 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20360 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20367 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20385 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20392 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20420 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20427 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20432 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20433 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20621 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20634 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20684 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20692 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20708 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20742 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20760 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20761 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20768 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20774 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20786 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20791 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20806 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20825 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20846 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20896 | 10 | — | 0290-3d-plot-1.js |
| labText | 20907 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20910 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20911 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20922 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20937 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20942 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20961 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20976 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21005 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21007 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21009 | 1 | — | 0290-3d-plot-1.js |
| digits | 21011 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21021 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21025 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21032 | 29 | — | 0290-3d-plot-1.js |
| digText | 21062 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21071 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21073 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21075 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21079 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21091 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21171 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21180 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21196 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21203 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21376 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21403 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21432 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21453 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21465 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21478 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21491 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21549 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21552 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21581 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21659 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21690 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21731 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21776 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21783 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21789 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21798 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21803 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21809 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21810 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21811 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21815 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21816 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21817 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21825 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21877 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21901 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21958 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21988 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22021 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22045 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22052 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22111 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22118 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22329 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22348 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22391 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22394 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22395 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22397 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22401 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22407 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22522 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22571 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22591 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22726 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22739 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22796 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22917 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23082 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23125 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23326 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23347 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23349 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23360 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23379 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23410 | 1 | — | 0310-3d-plot-3.js |
| pp | 23412 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23415 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23422 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23432 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23439 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23477 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23517 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23525 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23532 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23562 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23564 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23571 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23588 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23602 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23677 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23792 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23862 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23891 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23944 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23969 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24028 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24040 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24292 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24296 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25083 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25096 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25117 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25148 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25368 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25369 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25371 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25380 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25381 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25383 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25386 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25387 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25393 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25404 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25405 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25418 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25451 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25465 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25485 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25508 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25532 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25552 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25569 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25574 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25580 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25594 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25595 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25612 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25638 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25649 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25673 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25686 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25712 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26252 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26258 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26260 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26279 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26337 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26341 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26347 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26355 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26367 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26569 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26631 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26634 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26637 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26638 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26639 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26665 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26672 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26684 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26693 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26713 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26736 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26742 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26746 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26765 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26803 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26847 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26881 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26883 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26884 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26890 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26892 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26904 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26917 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26929 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26940 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26959 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26972 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26994 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27001 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27013 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27018 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27063 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27091 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27106 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27154 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27374 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27399 | 14 | — | 0380-user-definitions.js |
| noteNames | 27414 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27433 | 8 | — | 0380-user-definitions.js |
| noArgument | 27442 | 1 | — | 0380-user-definitions.js |
| savedForm | 27444 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27449 | 30 | — | 0380-user-definitions.js |
| renameDef | 27483 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27494 | 5 | — | 0380-user-definitions.js |
| defsNow | 27500 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27506 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27522 | 1 | — | 0380-user-definitions.js |
| openDefs | 27523 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27678 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27686 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27705 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27733 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27743 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27744 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27753 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27764 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27774 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27818 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27839 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27851 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27864 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27877 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27878 | 28 | — | 0400-history-search-selection.js |
| selKey | 27911 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27912 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27936 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27961 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27969 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27998 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28006 | 12 | — | 0400-history-search-selection.js |
| selMore | 28018 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28091 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28096 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28108 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28109 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28125 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28134 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28164 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28178 | 7 | — | 0410-memory-keys.js |
| showMemory | 28185 | 10 | — | 0410-memory-keys.js |
| memOp | 28201 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28220 | 1 | — | 0410-memory-keys.js |
| memRecall | 28229 | 3 | — | 0410-memory-keys.js |
| memAdd | 28234 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28304 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28310 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28327 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28332 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28349 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28359 | 5 | — | 0420-what-is-new.js |
| CARDS | 28366 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28374 | 5 | — | 0420-what-is-new.js |
| closeNews | 28381 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28382 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28426 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28449 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28450 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28453 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28464 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28466 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28495 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28505 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28510 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28519 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28569 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28571 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28587 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28596 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28605 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28623 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28645 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28663 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28672 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28689 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28692 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28698 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28707 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28717 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28728 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28753 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28757 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28764 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28785 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28786 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28800 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28806 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28812 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28827 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28931 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28938 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28966 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28972 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28981 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28988 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28995 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28997 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29003 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29008 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29013 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29014 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29015 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29024 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29029 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29040 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29047 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29071 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29074 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29091 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29122 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29129 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29132 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29135 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29139 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29150 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29169 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29391 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29409 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29411 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29419 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29422 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29431 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29438 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29445 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29473 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29474 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29478 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29490 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29504 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29566 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29599 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29687 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29700 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29737 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29739 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29741 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29744 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29751 | 1 | — | 0440-everyday-calculations.js |
| grown | 29754 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29756 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29835 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29837 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29876 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29883 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29885 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29890 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29892 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29901 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29902 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29903 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29905 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29907 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29920 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29924 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29925 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29929 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29988 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29998 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30008 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30106 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30180 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30229 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30306 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30350 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30360 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30419 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30426 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30428 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30449 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30456 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30502 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30517 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30521 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30527 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30533 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30580 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30596 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30598 | 5 | — | 0460-statistics-1.js |
| statNum | 30604 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30619 | 5 | — | 0460-statistics-1.js |
| statVal | 30628 | 4 | — | 0460-statistics-1.js |
| statPlain | 30640 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30651 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30663 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30675 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30688 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30695 | 4 | — | 0460-statistics-1.js |
| statMedian | 30705 | 1 | — | 0460-statistics-1.js |
| statSum | 30709 | 5 | — | 0460-statistics-1.js |
| statOne | 30715 | 17 | — | 0460-statistics-1.js |
| allSame | 30735 | 1 | — | 0460-statistics-1.js |
| statLine | 30738 | 17 | — | 0460-statistics-1.js |
| statR2 | 30757 | 10 | — | 0460-statistics-1.js |
| statModels | 30768 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30885 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30899 | 1 | — | 0460-statistics-1.js |
| notePut | 30900 | 1 | — | 0460-statistics-1.js |
| noteSum | 30901 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30902 | 21 | — | 0460-statistics-1.js |
| slipKey | 30951 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30953 | 155 | — | 0460-statistics-1.js |
| importDecode | 31123 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31140 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31161 | 7 | — | 0460-statistics-1.js |
| importParse | 31169 | 33 | — | 0460-statistics-1.js |
| importFailText | 31202 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31213 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31228 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31303 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31327 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31333 | 2 | — | 0460-statistics-1.js |
| noteWord | 31337 | 1 | — | 0460-statistics-1.js |
| noteUses | 31339 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31353 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32031 | 9 | — | 0460-statistics-1.js |
| DISTS | 32041 | 7 | — | 0460-statistics-1.js |
| distCheck | 32050 | 7 | — | 0460-statistics-1.js |
| distPdf | 32058 | 14 | — | 0460-statistics-1.js |
| distMoments | 32093 | 7 | — | 0470-statistics-2.js |
| distRange | 32100 | 8 | — | 0470-statistics-2.js |
| distExpr | 32114 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32131 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32174 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32202 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32218 | 8 | — | 0470-statistics-2.js |
| tickNum | 32226 | 1 | — | 0470-statistics-2.js |
| binStep | 32230 | 10 | — | 0470-statistics-2.js |
| statPoly | 32241 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32262 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32264 | 1 | — | 0470-statistics-2.js |
| statsNow | 32270 | 1 | — | 0470-statistics-2.js |
| statsWith | 32277 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32289 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32312 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32326 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33071 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33075 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33076 | 1 | — | 0470-statistics-2.js |
| unitKind | 33087 | 1 | — | 0470-statistics-2.js |
| convUnits | 33090 | 1 | — | 0470-statistics-2.js |
| unitShort | 33092 | 1 | — | 0470-statistics-2.js |
| unitName | 33094 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33096 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33097 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33099 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33101 | 4 | — | 0470-statistics-2.js |
| plainText | 33111 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33113 | 6 | — | 0470-statistics-2.js |
| currencySign | 33120 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33125 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33127 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33130 | 1 | — | 0470-statistics-2.js |
| unitParts | 33132 | 12 | — | 0470-statistics-2.js |
| unitFind | 33145 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33159 | 33 | — | 0470-statistics-2.js |
| openConverter | 33194 | 5 | — | 0470-statistics-2.js |
| convertPane | 33206 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33213 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33666 | 1 | — | 0480-tools-1.js |
| toolMatches | 33667 | 6 | — | 0480-tools-1.js |
| toolTexts | 33678 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33691 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33700 | 4 | — | 0480-tools-1.js |
| toolMoment | 33709 | 1 | — | 0480-tools-1.js |
| toolCopy | 33710 | 1 | — | 0480-tools-1.js |
| toolKeep | 33711 | 1 | — | 0480-tools-1.js |
| toolMemo | 33713 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33714 | 1 | — | 0480-tools-1.js |
| itApi | 33715 | 8 | — | 0480-tools-1.js |
| loadCAD | 33724 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33730 | 4 | — | 0480-tools-1.js |
| cadApi | 33734 | 12 | — | 0480-tools-1.js |
| openCAD | 33746 | 4 | — | 0480-tools-1.js |
| pickCad | 33752 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33777 | 8 | — | 0480-tools-1.js |
| cadArrived | 33785 | 26 | — | 0480-tools-1.js |
| loadAR | 33812 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33815 | 4 | — | 0480-tools-1.js |
| arApi | 33821 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33828 | 3 | — | 0480-tools-1.js |
| loadTech | 33834 | 4 | — | 0480-tools-1.js |
| jsonOf | 33838 | 1 | — | 0480-tools-1.js |
| techApi | 33839 | 23 | — | 0480-tools-1.js |
| openTech | 33862 | 3 | — | 0480-tools-1.js |
| openToolLine | 33866 | 1 | — | 0480-tools-1.js |
| itKindOf | 33871 | 15 | — | 0480-tools-1.js |
| itWork | 33886 | 4 | — | 0480-tools-1.js |
| itPreview | 33891 | 8 | — | 0480-tools-1.js |
| itCommit | 33900 | 11 | — | 0480-tools-1.js |
| updateItBand | 33914 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33930 | 3 | — | 0480-tools-1.js |
| useTool | 33933 | 11 | — | 0480-tools-1.js |
| toolRow | 33944 | 5 | — | 0480-tools-1.js |
| openTools | 33949 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34015 | 2 | — | 0480-tools-1.js |
| PV | 34018 | 23 | — | 0480-tools-1.js |
| PHYS | 34043 | 144 | — | 0480-tools-1.js |
| sigDigits | 34188 | 8 | — | 0480-tools-1.js |
| sigRound | 34198 | 13 | — | 0480-tools-1.js |
| unitShow | 34212 | 1 | — | 0480-tools-1.js |
| supNum | 34213 | 1 | — | 0480-tools-1.js |
| unitDim | 34216 | 8 | — | 0480-tools-1.js |
| closedExpr | 34227 | 1 | — | 0480-tools-1.js |
| physValue | 34228 | 16 | — | 0480-tools-1.js |
| physParse | 34245 | 6 | — | 0480-tools-1.js |
| physSolve | 34257 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34304 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34501 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34502 | 1 | — | 0480-tools-1.js |
| prRng | 34505 | 5 | — | 0480-tools-1.js |
| prGcd | 34510 | 1 | — | 0480-tools-1.js |
| prQ | 34511 | 1 | — | 0480-tools-1.js |
| prQtext | 34512 | 1 | — | 0480-tools-1.js |
| prPoly | 34515 | 9 | — | 0480-tools-1.js |
| prMake | 34525 | 75 | — | 0480-tools-1.js |
| prSteps | 34601 | 1 | — | 0480-tools-1.js |
| prAsk | 34602 | 6 | — | 0480-tools-1.js |
| prAnswer | 34609 | 8 | — | 0480-tools-1.js |
| prParts | 34618 | 7 | — | 0480-tools-1.js |
| prJudge | 34626 | 23 | — | 0480-tools-1.js |
| prHint | 34650 | 11 | — | 0480-tools-1.js |
| prRedo | 34661 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34662 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34663 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34667 | 2 | — | 0480-tools-1.js |
| prIsIT | 34669 | 1 | — | 0480-tools-1.js |
| prSub | 34670 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34671 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34672 | 76 | — | 0480-tools-1.js |
| prAskIT | 34748 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34774 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34786 | 18 | — | 0480-tools-1.js |
| prHintIT | 34805 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34833 | 32 | — | 0480-tools-1.js |
| itGoName | 34981 | 6 | — | 0490-tools-2.js |
| itGo | 34987 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34992 | 23 | — | 0490-tools-2.js |
| openITIndex | 35015 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35029 | 13 | — | 0490-tools-2.js |
| prPrint | 35042 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35052 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35162 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35246 | 1 | — | 0490-tools-2.js |
| cardOf | 35255 | 1 | — | 0490-tools-2.js |
| levelName | 35256 | 1 | — | 0490-tools-2.js |
| openLearn | 35257 | 30 | — | 0490-tools-2.js |
| cardGraph | 35288 | 37 | — | 0490-tools-2.js |
| cardExample | 35329 | 18 | — | 0490-tools-2.js |
| cardSection | 35347 | 1 | — | 0490-tools-2.js |
| symLearned | 35364 | 1 | — | 0490-tools-2.js |
| symDictInto | 35365 | 25 | — | 0490-tools-2.js |
| symExample | 35394 | 7 | — | 0490-tools-2.js |
| symSlider | 35402 | 28 | — | 0490-tools-2.js |
| openSymCard | 35431 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35458 | 33 | — | 0490-tools-2.js |
| openCard | 35492 | 34 | — | 0490-tools-2.js |
| autoArgs | 35527 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35528 | 27 | — | 0490-tools-2.js |
| keyWhere | 35559 | 8 | — | 0490-tools-2.js |
| howShown | 35567 | 1 | — | 0490-tools-2.js |
| howGo | 35568 | 1 | — | 0490-tools-2.js |
| howRow | 35569 | 9 | — | 0490-tools-2.js |
| cardForLine | 35579 | 24 | — | 0490-tools-2.js |
| cardKeys | 35604 | 1 | — | 0490-tools-2.js |
| cardHow | 35609 | 7 | — | 0490-tools-2.js |
| lsE | 35617 | 1 | — | 0490-tools-2.js |
| lsS | 35618 | 1 | — | 0490-tools-2.js |
| ownText | 35620 | 1 | — | 0490-tools-2.js |
| lessonFill | 35631 | 10 | — | 0490-tools-2.js |
| prHow | 35643 | 1 | — | 0490-tools-2.js |
| unitSheet | 35646 | 10 | — | 0490-tools-2.js |
| newestLine | 35659 | 1 | — | 0490-tools-2.js |
| openToolId | 35660 | 1 | — | 0490-tools-2.js |
| open3dTry | 35661 | 7 | — | 0490-tools-2.js |
| needLine | 35668 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35669 | 36 | — | 0490-tools-2.js |
| openAppCard | 35705 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35724 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35729 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35737 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35749 | 8 | — | 0500-lists.js |
| openLists | 35757 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35781 | 2 | — | 0510-result-actions.js |
| copyActs | 35783 | 1 | — | 0510-result-actions.js |
| valueSheet | 35784 | 6 | — | 0510-result-actions.js |
| resultSheet | 35798 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35811 | 7 | — | 0510-result-actions.js |
| keepResult | 35825 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36000 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36208 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36251 | 1 | — | 0520-settings.js |
| updateChips | 36252 | 12 | — | 0520-settings.js |
| fitBar | 36272 | 6 | — | 0520-settings.js |
| fitEntry | 36297 | 27 | — | 0520-settings.js |
| fieldInSight | 36326 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36336 | 10 | — | 0520-settings.js |
| precisionOther | 36347 | 6 | — | 0520-settings.js |
| cycle | 36353 | 7 | — | 0520-settings.js |
| quickNow | 36364 | 1 | — | 0520-settings.js |
| quickSheet | 36365 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36387 | 6 | — | 0520-settings.js |
| saveSettings | 36398 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36416 | 5 | — | 0530-about.js |
| shareApp | 36422 | 6 | — | 0530-about.js |
| sendFeedback | 36430 | 9 | — | 0530-about.js |
| openAbout | 36439 | 51 | — | 0530-about.js |
| loadLicenses | 36491 | 10 | — | 0530-about.js |
| openLicenses | 36501 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36530 | 1 | — | 0540-pro.js |
| proPrompt | 36536 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36573 | 5 | — | 0540-pro.js |
| openTerms | 36581 | 1 | — | 0540-pro.js |
| cautionLine | 36587 | 4 | — | 0540-pro.js |
| joinSentences | 36592 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36597 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36609 | 1 | — | 0540-pro.js |
| PRO_LINE | 36611 | 24 | — | 0540-pro.js |
| PRO_INFO | 36636 | 32 | — | 0540-pro.js |
| proFeatures | 36672 | 7 | — | 0540-pro.js |
| proIco | 36702 | 6 | — | 0540-pro.js |
| freeFeatures | 36709 | 6 | — | 0540-pro.js |
| openPro | 36715 | 7 | — | 0540-pro.js |
| proStrip | 36726 | 18 | — | 0540-pro.js |
| fillPro | 36744 | 78 | — | 0540-pro.js |
| buyPro | 36822 | 4 | — | 0540-pro.js |
| restorePro | 36826 | 5 | — | 0540-pro.js |
| proChanged | 36832 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36848 | 30 | — | 0550-export.js |
| plainNumber | 36883 | 4 | — | 0550-export.js |
| clearHistImport | 36895 | 4 | histImport | 0550-export.js |
| importHistory | 36899 | 6 | histImport | 0550-export.js |
| csvContext | 36920 | 6 | — | 0550-export.js |
| readContext | 36926 | 13 | — | 0550-export.js |
| mapSnapshot | 36939 | 1 | — | 0550-export.js |
| fitFormOk | 36944 | 1 | — | 0550-export.js |
| histArith | 36945 | 1 | — | 0550-export.js |
| histValueOk | 36946 | 1 | — | 0550-export.js |
| saysExact | 36949 | 1 | — | 0550-export.js |
| keptValueOk | 36950 | 1 | — | 0550-export.js |
| histDec | 36958 | 1 | — | 0550-export.js |
| histKindCell | 36966 | 1 | — | 0550-export.js |
| histValueCell | 36974 | 1 | — | 0550-export.js |
| histSolFits | 36977 | 9 | — | 0550-export.js |
| histValueFits | 36989 | 21 | — | 0550-export.js |
| histToolFromFile | 37014 | 15 | — | 0550-export.js |
| exprForm | 37033 | 1 | — | 0550-export.js |
| histKeyExpr | 37034 | 1 | — | 0550-export.js |
| histFromComma | 37036 | 7 | — | 0550-export.js |
| histFromFile | 37047 | 6 | — | 0550-export.js |
| histExprFromFile | 37056 | 4 | — | 0550-export.js |
| histMinute | 37062 | 1 | — | 0550-export.js |
| histFileSame | 37075 | 23 | — | 0550-export.js |
| histAnswerKey | 37101 | 6 | — | 0550-export.js |
| histSameLine | 37110 | 2 | — | 0550-export.js |
| renumberRead | 37116 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37131 | 6 | — | 0550-export.js |
| parseHistoryFile | 37138 | 94 | — | 0550-export.js |
| histCsvKey | 37257 | 1 | — | 0550-export.js |
| readHistoryFile | 37266 | 85 | histPinned | 0550-export.js |
| historyFileText | 37355 | 1 | — | 0550-export.js |
| exportHistory | 37358 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37389 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37394 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37402 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37412 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37418 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37427 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37445 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37475 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37498 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37505 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37542 | 7 | — | 0570-back-pause.js |
| resetKeys | 37553 | 5 | — | 0570-back-pause.js |
| resetSheet | 37558 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37583 | 12 | — | 0570-back-pause.js |
| undoReady | 37597 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37601 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37603 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37606 | 7 | — | 0570-back-pause.js |
| resetAll | 37613 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37643 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37652 | 23 | — | 0570-back-pause.js |
| defsOf | 37675 | 1 | — | 0570-back-pause.js |
| namesGone | 37677 | 10 | — | 0570-back-pause.js |
| putBackLater | 37690 | 7 | — | 0570-back-pause.js |
| lostSheet | 37699 | 10 | — | 0570-back-pause.js |
| resetUndo | 37709 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37770 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37779 | 4 | — | 0570-back-pause.js |
| plainObj | 37783 | 1 | — | 0570-back-pause.js |
| keptInner | 37785 | 1 | — | 0570-back-pause.js |
| nameOk | 37787 | 1 | — | 0570-back-pause.js |
| textOk | 37788 | 1 | — | 0570-back-pause.js |
| defVarOk | 37789 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37790 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37793 | 2 | — | 0570-back-pause.js |
| backupValue | 37796 | 57 | — | 0570-back-pause.js |
| backupCheck | 37856 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37905 | 4 | — | 0570-back-pause.js |
| utf8Size | 37930 | 10 | — | 0570-back-pause.js |
| megabytes | 37940 | 1 | — | 0570-back-pause.js |
| groupedInt | 37941 | 1 | — | 0570-back-pause.js |
| backupOver | 37943 | 35 | — | 0570-back-pause.js |
| backupData | 37979 | 24 | — | 0570-back-pause.js |
| backupExport | 38003 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38040 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38054 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38072 | 13 | — | 0570-back-pause.js |
| backupArrived | 38086 | 7 | — | 0570-back-pause.js |
| backupSheet | 38094 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38124 | 1 | — | 0570-back-pause.js |
| defineEach | 38126 | 13 | — | 0570-back-pause.js |
| backupApply | 38139 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38190 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38191 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38224 | 3 | — | 0580-boot.js |
| activeSkin | 38227 | 1 | — | 0580-boot.js |
| skinFace | 38229 | 6 | — | 0580-boot.js |
| openSettingAt | 38236 | 8 | — | 0580-boot.js |
| openThemes | 38245 | 5 | — | 0580-boot.js |
| closeSkinTip | 38255 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38256 | 21 | skinTip | 0580-boot.js |
| tellBars | 38280 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38290 | 7 | — | 0580-boot.js |
| addKeyHint | 38298 | 4 | — | 0580-boot.js |
| syncKeyHints | 38302 | 6 | — | 0580-boot.js |
| fitKeyHints | 38310 | 13 | — | 0580-boot.js |
| applyTheme | 38324 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38355 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38380 | 19 | — | 0580-boot.js |
| chooseLanguage | 38402 | 5 | — | 0580-boot.js |
| langAutoLabel | 38408 | 5 | — | 0580-boot.js |
| langAutoNote | 38413 | 1 | — | 0580-boot.js |
| setLanguage | 38414 | 25 | — | 0580-boot.js |
| boot | 38463 | 29 | — | 0580-boot.js |
| startupMark | 38497 | 8 | — | 0580-boot.js |
| startEngine | 38505 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
