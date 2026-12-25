# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,558、ページの関数の一番上の関数 1,754、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24292 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32322 | 741 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31349 | 673 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25708 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5512 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24036 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33209 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 29165 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 27150 | 219 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 14387 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 35996 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17744 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26363 | 199 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23121 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9396 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34300 | 189 | tools | 0480-tools-1.js |
| build3d | 20429 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22114 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21199 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 17967 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 22913 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11817 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 30949 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27519 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17223 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34039 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17487 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18531 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4941 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15090 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11986 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1815 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2810 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29402 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1637 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11138 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1822 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2315 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27700 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8512 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2777 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27813 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31222 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1819 | 57 | 2 | keepLine, releaseKept |
| histSel | 1797 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1824 | 8 | 2 | liveCell, liveCellOff |
| page | 2106 | 7 | 2 | setPage, settingsChanged |
| sugData | 13128 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1799 | 5 | 2 | memAdd, memOp |
| backupTip | 38185 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1797 | 4 | 2 | closeNews, showNews |
| fromBand | 1825 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5441 | 4 | 2 | commit, commitWork |
| ansLater | 561 | 3 | 2 | ansAgain, ansBack |
| committing | 5441 | 3 | 2 | commit, commitWork |
| skinTip | 38250 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1797 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1824 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1895 | 2 | 2 | autoFold, foldKeys |
| refitT | 810 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 891 | 1 | 2 | openSettings, saveSettings |
| livePending | 1823 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5441 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12475 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13128 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 36888 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 28591 | 4 | 1 | digitsMark |
| histReveal | 1828 | 3 | 1 | revealHistLine |
| pinch | 1955 | 3 | 1 | bindPinch |
| engineName | 36402 | 3 | 1 | startEngine |
| ansFromPage | 571 | 2 | 1 | setAnsFromPage |
| liveRes | 1823 | 2 | 1 | showPreview |
| progEl | 2487 | 2 | 1 | progBand |
| rpnEl | 2687 | 2 | 1 | rpnPaint |
| previewTimer | 3521 | 2 | 1 | exprChanged |
| busyTimer | 5441 | 2 | 1 | commitWork |
| flashTimer | 5805 | 2 | 1 | flashRecorded |
| iRad | 15496 | 2 | 1 | computeCurveSolid |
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
| treeProblem | 3577 | 19 | — | 0090-elements-2.js |
| isOpen | 3597 | 1 | — | 0090-elements-2.js |
| updateMathView | 3601 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3634 | 9 | — | 0090-elements-2.js |
| mathMarks | 3646 | 9 | — | 0090-elements-2.js |
| naturalSource | 3659 | 8 | — | 0090-elements-2.js |
| revealAt | 3667 | 10 | — | 0090-elements-2.js |
| revealIn | 3678 | 5 | — | 0090-elements-2.js |
| inputNotes | 3728 | 70 | — | 0090-elements-2.js |
| withNotes | 3800 | 10 | — | 0090-elements-2.js |
| previewFor | 3812 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3837 | 9 | — | 0090-elements-2.js |
| previewRefs | 3849 | 9 | — | 0090-elements-2.js |
| runPreview | 3858 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3895 | 16 | — | 0090-elements-2.js |
| resultOf | 3913 | 1 | — | 0090-elements-2.js |
| shownText | 3914 | 6 | — | 0090-elements-2.js |
| displayResult | 3920 | 6 | — | 0090-elements-2.js |
| copyResultText | 3928 | 5 | — | 0090-elements-2.js |
| latexOf | 3936 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3970 | 20 | — | 0090-elements-2.js |
| ungroupText | 3992 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3998 | 4 | — | 0090-elements-2.js |
| resultText | 4002 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4013 | 40 | — | 0090-elements-2.js |
| supText | 4066 | 1 | — | 0090-elements-2.js |
| topApprox | 4068 | 13 | — | 0090-elements-2.js |
| resultLines | 4082 | 7 | — | 0090-elements-2.js |
| hasUnits | 4090 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4096 | 7 | — | 0090-elements-2.js |
| numberNodes | 4106 | 41 | — | 0090-elements-2.js |
| plainInto | 4148 | 14 | — | 0090-elements-2.js |
| groupText | 4168 | 14 | — | 0090-elements-2.js |
| mathWords | 4186 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4250 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4281 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4318 | 7 | — | 0090-elements-2.js |
| showResult | 4325 | 20 | — | 0090-elements-2.js |
| showReply | 4345 | 1 | — | 0090-elements-2.js |
| fitLines | 4348 | 33 | — | 0090-elements-2.js |
| isMathWord | 4384 | 1 | — | 0090-elements-2.js |
| mathResult | 4387 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4598 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4599 | 6 | — | 0090-elements-2.js |
| argName | 4685 | 8 | — | 0090-elements-2.js |
| argNames | 4693 | 1 | — | 0090-elements-2.js |
| kindText | 4694 | 7 | — | 0090-elements-2.js |
| localMessage | 4703 | 16 | — | 0090-elements-2.js |
| sayable | 4727 | 1 | — | 0090-elements-2.js |
| POLE | 4728 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4729 | 1 | — | 0090-elements-2.js |
| typedCall | 4731 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4735 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4746 | 1 | — | 0100-giac-1.js |
| casKind | 4750 | 4 | — | 0100-giac-1.js |
| lateReply | 4754 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4756 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4769 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4770 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4780 | 7 | — | 0100-giac-1.js |
| casHint | 4788 | 13 | — | 0100-giac-1.js |
| casLoad | 4804 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4808 | 9 | — | 0100-giac-1.js |
| casFailText | 4819 | 1 | — | 0100-giac-1.js |
| casPlain | 4826 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4827 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4832 | 6 | — | 0100-giac-1.js |
| casChecks | 4841 | 1 | — | 0100-giac-1.js |
| casSame | 4842 | 1 | — | 0100-giac-1.js |
| casClose | 4842 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4843 | 1 | — | 0100-giac-1.js |
| casCheck | 4843 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4850 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4880 | 21 | — | 0100-giac-1.js |
| casAngled | 4906 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4912 | 16 | — | 0100-giac-1.js |
| casSigned | 4931 | 9 | — | 0100-giac-1.js |
| casTry | 4941 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5089 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5112 | 64 | — | 0100-giac-1.js |
| whyNone | 5177 | 6 | — | 0100-giac-1.js |
| topArgs | 5184 | 10 | — | 0100-giac-1.js |
| orderNote | 5196 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5199 | 1 | — | 0100-giac-1.js |
| engineForm | 5200 | 1 | — | 0100-giac-1.js |
| exactAgain | 5211 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5222 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5260 | 15 | — | 0100-giac-1.js |
| quantityName | 5275 | 1 | — | 0100-giac-1.js |
| dimText | 5277 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5289 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5294 | 25 | — | 0100-giac-1.js |
| showPreview | 5327 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5339 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5340 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5341 | 36 | — | 0100-giac-1.js |
| inchHint | 5380 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5394 | 1 | — | 0100-giac-1.js |
| symbolNote | 5397 | 21 | — | 0100-giac-1.js |
| inNote | 5419 | 4 | — | 0100-giac-1.js |
| inchNote | 5423 | 10 | — | 0100-giac-1.js |
| cutMessage | 5434 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5456 | 1 | — | 0100-giac-1.js |
| fieldStep | 5457 | 1 | — | 0100-giac-1.js |
| later | 5458 | 1 | — | 0100-giac-1.js |
| waits | 5459 | 1 | — | 0100-giac-1.js |
| commit | 5480 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5499 | 7 | — | 0100-giac-1.js |
| exactCame | 5509 | 3 | — | 0100-giac-1.js |
| commitWork | 5512 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5797 | 1 | — | 0100-giac-1.js |
| keptStale | 5798 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5802 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5806 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5816 | 12 | — | 0100-giac-1.js |
| keepLine | 5828 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5869 | 20 | — | 0100-giac-1.js |
| releaseKept | 5891 | 31 | kept | 0100-giac-1.js |
| keptRoom | 5923 | 1 | — | 0100-giac-1.js |
| keptCut | 5930 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 5981 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6006 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6034 | 16 | — | 0100-giac-1.js |
| definitionMade | 6050 | 26 | — | 0100-giac-1.js |
| setInput | 6076 | 12 | — | 0100-giac-1.js |
| hasAns | 6094 | 1 | — | 0110-giac-2.js |
| ansResolved | 6095 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6116 | 7 | — | 0110-giac-2.js |
| announce | 6148 | 7 | — | 0110-giac-2.js |
| formBoxes | 6181 | 1 | — | 0110-giac-2.js |
| cfRow | 6183 | 1 | — | 0110-giac-2.js |
| cfCol | 6184 | 1 | — | 0110-giac-2.js |
| cfOp | 6185 | 1 | — | 0110-giac-2.js |
| cfBig | 6186 | 1 | — | 0110-giac-2.js |
| cfT | 6187 | 1 | — | 0110-giac-2.js |
| cfLbl | 6188 | 1 | — | 0110-giac-2.js |
| textWidth | 6288 | 1 | — | 0110-giac-2.js |
| cfTeX | 6290 | 1 | — | 0110-giac-2.js |
| renderTeX | 6291 | 4 | — | 0110-giac-2.js |
| scanBox | 6299 | 11 | — | 0110-giac-2.js |
| boxText | 6311 | 5 | — | 0110-giac-2.js |
| asUnknown | 6319 | 5 | — | 0110-giac-2.js |
| formUnknown | 6327 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6329 | 9 | — | 0110-giac-2.js |
| formVar | 6339 | 5 | — | 0110-giac-2.js |
| formValue | 6344 | 10 | — | 0110-giac-2.js |
| eqNames | 6355 | 4 | — | 0110-giac-2.js |
| countEq | 6359 | 1 | — | 0110-giac-2.js |
| formProblems | 6361 | 36 | — | 0110-giac-2.js |
| formMissing | 6398 | 9 | — | 0110-giac-2.js |
| openForm | 6408 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6531 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6593 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6617 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6667 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6671 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6706 | 7 | — | 0110-giac-2.js |
| showCellPos | 6713 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6718 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6747 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6757 | 1 | — | 0110-giac-2.js |
| buildEquations | 6758 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6792 | 2 | — | 0110-giac-2.js |
| removeEquation | 6794 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6805 | 6 | — | 0110-giac-2.js |
| eqSide | 6812 | 5 | — | 0110-giac-2.js |
| solveExpr | 6817 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6831 | 4 | — | 0110-giac-2.js |
| closeForm | 6835 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6847 | 4 | — | 0110-giac-2.js |
| focusBox | 6854 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6863 | 11 | — | 0110-giac-2.js |
| formEnter | 6877 | 17 | — | 0110-giac-2.js |
| formChanged | 6894 | 68 | — | 0110-giac-2.js |
| revealResult | 6966 | 14 | — | 0110-giac-2.js |
| formInsert | 6981 | 17 | — | 0110-giac-2.js |
| formCalculate | 6998 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7031 | 8 | — | 0110-giac-2.js |
| formRestore | 7039 | 8 | — | 0110-giac-2.js |
| formRemember | 7048 | 19 | — | 0110-giac-2.js |
| keepDraft | 7070 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7075 | 5 | — | 0110-giac-2.js |
| formStep | 7081 | 14 | — | 0110-giac-2.js |
| formClear | 7095 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7106 | 23 | — | 0110-giac-2.js |
| matrixCells | 7130 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7140 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7153 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 7170 | 11 | — | 0110-giac-2.js |
| pasteValue | 7183 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7191 | 10 | — | 0110-giac-2.js |
| pastedValues | 7202 | 12 | — | 0110-giac-2.js |
| pasteText | 7216 | 6 | — | 0110-giac-2.js |
| clipApi | 7225 | 1 | — | 0110-giac-2.js |
| clipShow | 7228 | 4 | — | 0110-giac-2.js |
| clipLook | 7232 | 8 | — | 0110-giac-2.js |
| clipPaste | 7240 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7253 | 60 | — | 0110-giac-2.js |
| pastedExpr | 7320 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7329 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7358 | 27 | — | 0110-giac-2.js |
| parseBlock | 7385 | 17 | — | 0110-giac-2.js |
| formPaste | 7402 | 42 | — | 0110-giac-2.js |
| splitTop | 7446 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7457 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7500 | 9 | — | 0110-giac-2.js |
| hasX | 7515 | 1 | — | 0110-giac-2.js |
| r6 | 7516 | 1 | — | 0110-giac-2.js |
| eqVars | 7517 | 4 | — | 0110-giac-2.js |
| formGraphable | 7521 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7541 | 12 | — | 0110-giac-2.js |
| around | 7553 | 1 | — | 0110-giac-2.js |
| pairText | 7554 | 1 | — | 0110-giac-2.js |
| formGraph | 7555 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7639 | 11 | — | 0120-giac-3.js |
| plotSystem | 7651 | 15 | — | 0120-giac-3.js |
| matrixRows | 7677 | 15 | — | 0120-giac-3.js |
| graphRoute | 7692 | 39 | — | 0120-giac-3.js |
| graphOf | 7731 | 23 | — | 0120-giac-3.js |
| graphLabel | 7755 | 2 | — | 0120-giac-3.js |
| plottable | 7762 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7771 | 1 | — | 0120-giac-3.js |
| beforeClose | 7773 | 4 | — | 0120-giac-3.js |
| selectBox | 7779 | 17 | — | 0120-giac-3.js |
| firstPart | 7798 | 1 | — | 0120-giac-3.js |
| referenceParts | 7812 | 1 | — | 0120-giac-3.js |
| referenceText | 7813 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7814 | 1 | — | 0120-giac-3.js |
| lineRefs | 7816 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7817 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7844 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7866 | 1 | — | 0120-giac-3.js |
| refsPut | 7868 | 22 | — | 0120-giac-3.js |
| putAns | 7894 | 8 | — | 0120-giac-3.js |
| ansPutIn | 7905 | 1 | — | 0120-giac-3.js |
| isOwnName | 7916 | 1 | — | 0120-giac-3.js |
| ansApart | 7917 | 1 | — | 0120-giac-3.js |
| ansFixed | 7918 | 12 | — | 0120-giac-3.js |
| ansNot | 7930 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 7944 | 1 | — | 0120-giac-3.js |
| hasConstant | 7977 | 4 | — | 0120-giac-3.js |
| rowValue | 7982 | 9 | — | 0120-giac-3.js |
| insertText | 7995 | 1 | — | 0120-giac-3.js |
| wrapValue | 7996 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 7999 | 7 | — | 0120-giac-3.js |
| roundHowText | 8007 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8013 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8019 | 1 | — | 0120-giac-3.js |
| sureZeros | 8024 | 5 | — | 0120-giac-3.js |
| farFrom | 8030 | 8 | — | 0120-giac-3.js |
| halfUlp | 8039 | 1 | — | 0120-giac-3.js |
| keptValue | 8047 | 10 | — | 0120-giac-3.js |
| applyUnc | 8059 | 1 | — | 0120-giac-3.js |
| settlePM | 8064 | 1 | — | 0120-giac-3.js |
| settleUnc | 8069 | 23 | — | 0120-giac-3.js |
| pmRight | 8109 | 1 | — | 0120-giac-3.js |
| lossKind | 8110 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8125 | 1 | — | 0120-giac-3.js |
| lossFound | 8129 | 18 | — | 0120-giac-3.js |
| settleLoss | 8149 | 35 | — | 0120-giac-3.js |
| lossPreview | 8186 | 6 | — | 0120-giac-3.js |
| decParts | 8194 | 1 | — | 0120-giac-3.js |
| sigDigits | 8196 | 1 | — | 0120-giac-3.js |
| roundSig | 8198 | 1 | — | 0120-giac-3.js |
| decAgree | 8200 | 1 | — | 0120-giac-3.js |
| curPrecision | 8202 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8206 | 1 | — | 0120-giac-3.js |
| ansBack | 8222 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8240 | 1 | — | 0120-giac-3.js |
| bigGet | 8246 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8249 | 1 | — | 0120-giac-3.js |
| bigTried | 8250 | 1 | — | 0120-giac-3.js |
| hpGet | 8251 | 1 | — | 0120-giac-3.js |
| selUnc | 8255 | 5 | — | 0120-giac-3.js |
| lineUsable | 8261 | 1 | — | 0120-giac-3.js |
| refApprox | 8263 | 7 | — | 0120-giac-3.js |
| refineRefs | 8274 | 36 | — | 0120-giac-3.js |
| askExact | 8316 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8324 | 10 | — | 0120-giac-3.js |
| knowSure | 8336 | 26 | — | 0120-giac-3.js |
| sureRefs | 8363 | 6 | — | 0120-giac-3.js |
| lineAgain | 8374 | 1 | — | 0120-giac-3.js |
| ungrouped | 8375 | 1 | — | 0120-giac-3.js |
| bigExact | 8376 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8417 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8429 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8435 | 4 | — | 0120-giac-3.js |
| insertResult | 8440 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8479 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8488 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8490 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8496 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8497 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8505 | 1 | — | 0120-giac-3.js |
| renderHistory | 8513 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8552 | 4 | — | 0120-giac-3.js |
| drawOlder | 8556 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8571 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8575 | 12 | — | 0120-giac-3.js |
| historyItem | 8588 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8651 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8677 | 16 | — | 0120-giac-3.js |
| oneItems | 8700 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8701 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8702 | 11 | — | 0120-giac-3.js |
| oneLines | 8713 | 14 | — | 0120-giac-3.js |
| edgeFade | 8729 | 6 | — | 0120-giac-3.js |
| fadeSel | 8739 | 1 | — | 0120-giac-3.js |
| fadesIn | 8740 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8753 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8765 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8796 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8848 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8849 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8857 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 8892 | 1 | — | 0120-giac-3.js |
| historyMenu | 8893 | 93 | — | 0120-giac-3.js |
| functionOfX | 8989 | 8 | — | 0120-giac-3.js |
| outerParens | 8998 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9017 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9076 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9086 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9096 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9109 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9114 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9126 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9128 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9141 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9144 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9164 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9170 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9171 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9178 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9208 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9209 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9213 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9231 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9349 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9396 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9587 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9649 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9684 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9705 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10819 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10833 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10836 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10842 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10843 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10860 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10864 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10865 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10877 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10887 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10949 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10989 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11122 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11164 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11171 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11172 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11184 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11185 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11186 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11187 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11193 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11219 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11230 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11244 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11312 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11354 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11363 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11372 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11381 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11391 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11407 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11415 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11421 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11437 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11442 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11454 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11455 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11457 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11460 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11466 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11479 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11480 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11482 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11489 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11507 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11518 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11523 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11537 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11553 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11560 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11568 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11569 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11618 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11620 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11667 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11685 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11693 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11714 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11715 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11728 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11744 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11778 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11792 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11799 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11800 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11812 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11817 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11978 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11988 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12006 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12015 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12036 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12042 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12063 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12069 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12079 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12094 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12126 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12131 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12170 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12200 | 4 | — | 0150-a-line-of-the.js |
| layers | 12204 | 17 | — | 0150-a-line-of-the.js |
| panel | 12223 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12268 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12343 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12351 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12368 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12419 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12449 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12476 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12481 | 14 | — | 0160-examples.js |
| runStarter | 12495 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12505 | 1 | — | 0160-examples.js |
| useExample | 12647 | 4 | — | 0160-examples.js |
| openExamples | 12651 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12687 | 8 | — | 0170-catalogs.js |
| readCatalog | 12695 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12749 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12757 | 7 | — | 0170-catalogs.js |
| catName | 12805 | 1 | — | 0170-catalogs.js |
| openCatalog | 12967 | 68 | — | 0170-catalogs.js |
| localName | 13040 | 8 | — | 0170-catalogs.js |
| catalogRow | 13048 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13088 | 6 | — | 0170-catalogs.js |
| argSep | 13096 | 1 | — | 0170-catalogs.js |
| syntaxText | 13097 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13108 | 4 | — | 0170-catalogs.js |
| useItem | 13112 | 5 | — | 0170-catalogs.js |
| unitText | 13155 | 5 | — | 0170-catalogs.js |
| loadSugData | 13160 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13167 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13195 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13211 | 15 | — | 0170-catalogs.js |
| unitsIn | 13228 | 14 | — | 0170-catalogs.js |
| unitNote | 13242 | 1 | — | 0170-catalogs.js |
| conversionChips | 13281 | 13 | — | 0170-catalogs.js |
| nameChips | 13296 | 40 | — | 0170-catalogs.js |
| unitCategory | 13337 | 4 | — | 0170-catalogs.js |
| showSuggest | 13341 | 11 | — | 0170-catalogs.js |
| applySuggest | 13353 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13380 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13422 | 62 | — | 0170-catalogs.js |
| argContext | 13490 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13508 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13545 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13577 | 1 | — | 0180-plot.js |
| topParts | 13579 | 12 | — | 0180-plot.js |
| topEquals | 13592 | 9 | — | 0180-plot.js |
| polarText | 13602 | 1 | — | 0180-plot.js |
| lineItems | 13604 | 28 | — | 0180-plot.js |
| equal2dKey | 13636 | 1 | — | 0180-plot.js |
| equal2dFor | 13637 | 9 | — | 0180-plot.js |
| plotItems | 13646 | 7 | — | 0180-plot.js |
| itemDefines | 13656 | 1 | — | 0180-plot.js |
| boxKind | 13671 | 1 | — | 0180-plot.js |
| tRange | 13673 | 1 | — | 0180-plot.js |
| sampleCurve | 13675 | 28 | — | 0180-plot.js |
| marchCells | 13705 | 48 | — | 0180-plot.js |
| gridAxis | 13753 | 1 | — | 0180-plot.js |
| computeImplicit | 13755 | 50 | — | 0180-plot.js |
| implicitWindow | 13806 | 8 | — | 0180-plot.js |
| shownExpr | 13817 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13829 | 1 | — | 0190-sliders.js |
| fkLetters | 13832 | 4 | — | 0190-sliders.js |
| sliderLetters | 13836 | 10 | — | 0190-sliders.js |
| withSliders | 13847 | 4 | — | 0190-sliders.js |
| sliderOf | 13854 | 9 | — | 0190-sliders.js |
| sliderSet | 13863 | 5 | — | 0190-sliders.js |
| sliderValues | 13868 | 5 | — | 0190-sliders.js |
| sliderShown | 13873 | 1 | — | 0190-sliders.js |
| sliderBox | 13876 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14004 | 22 | — | 0190-sliders.js |
| sliderGif | 14028 | 39 | — | 0190-sliders.js |
| frameWithBand | 14068 | 12 | — | 0190-sliders.js |
| closedCurve | 14082 | 6 | — | 0190-sliders.js |
| selfCrossings | 14094 | 35 | — | 0190-sliders.js |
| crossesItself | 14129 | 40 | — | 0190-sliders.js |
| polarCover | 14178 | 42 | — | 0190-sliders.js |
| overlapShare | 14220 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14260 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14291 | 1 | — | 0190-sliders.js |
| curveValue | 14292 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14313 | 23 | — | 0190-sliders.js |
| computeCurves | 14336 | 12 | — | 0190-sliders.js |
| curvesBox | 14349 | 8 | — | 0190-sliders.js |
| drawCurves | 14357 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14377 | 10 | — | 0190-sliders.js |
| openPlot | 14387 | 212 | — | 0190-sliders.js |
| openPlotWith | 14607 | 30 | — | 0190-sliders.js |
| askEngine | 14642 | 4 | — | 0190-sliders.js |
| askNumber | 14651 | 4 | — | 0190-sliders.js |
| askText | 14657 | 1 | — | 0190-sliders.js |
| withoutC | 14661 | 8 | — | 0190-sliders.js |
| applyPending | 14670 | 45 | — | 0190-sliders.js |
| compute | 14715 | 98 | — | 0190-sliders.js |
| autoView | 14813 | 50 | — | 0190-sliders.js |
| ctlRoom | 14864 | 4 | — | 0190-sliders.js |
| withoutRoom | 14869 | 5 | — | 0190-sliders.js |
| gifRoom | 14875 | 5 | — | 0190-sliders.js |
| niceStep | 14880 | 6 | — | 0190-sliders.js |
| fmt | 14887 | 7 | — | 0190-sliders.js |
| gridValues | 14896 | 8 | — | 0190-sliders.js |
| viewOk | 14905 | 4 | — | 0190-sliders.js |
| draw | 14909 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15020 | 27 | — | 0190-sliders.js |
| shortValue | 15049 | 10 | — | 0190-sliders.js |
| zoom | 15059 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15090 | 134 | — | 0190-sliders.js |
| showPoint | 15224 | 22 | — | 0190-sliders.js |
| setItems | 15247 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15279 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15327 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15328 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15333 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15349 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15353 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15354 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15369 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15398 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15408 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15433 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15494 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15500 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15502 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15506 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15517 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15528 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15538 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15564 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15582 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15606 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15618 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15627 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15630 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15632 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15640 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15660 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15683 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15691 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15693 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15707 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15733 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15735 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15741 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15756 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15764 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15766 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15786 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15809 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15815 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15822 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15844 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15875 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 15881 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 15891 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 15923 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 15943 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 15945 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 15955 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 15973 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 15981 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 15988 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16005 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16017 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16030 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16032 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16037 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16043 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16044 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16046 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16047 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16054 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16064 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16072 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16124 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16129 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16137 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16152 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16184 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16252 | 62 | — | 0230-area.js |
| syncAreaBox | 16315 | 8 | — | 0230-area.js |
| setAreaOpen | 16325 | 11 | — | 0230-area.js |
| revToggled | 16338 | 11 | — | 0230-area.js |
| revFailed | 16357 | 6 | — | 0230-area.js |
| revLit | 16363 | 1 | — | 0230-area.js |
| revTo3d | 16364 | 25 | — | 0230-area.js |
| revHint | 16391 | 13 | — | 0230-area.js |
| revReady | 16406 | 7 | — | 0230-area.js |
| buildShapes | 16417 | 27 | — | 0230-area.js |
| buildShapes2d | 16444 | 1 | — | 0230-area.js |
| drawShape2d | 16447 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16459 | 23 | — | 0230-area.js |
| areaG | 16482 | 1 | — | 0230-area.js |
| areaTyped | 16486 | 1 | — | 0230-area.js |
| areaPairChanged | 16487 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16559 | 16 | — | 0230-area.js |
| findCrossings | 16579 | 44 | — | 0230-area.js |
| crossingsOver | 16626 | 12 | — | 0230-area.js |
| niceNumber | 16640 | 14 | — | 0230-area.js |
| short | 16654 | 1 | — | 0230-area.js |
| splitRoots | 16656 | 8 | — | 0230-area.js |
| computeArea | 16667 | 11 | — | 0230-area.js |
| areaNotDrawn | 16679 | 10 | — | 0230-area.js |
| areaKey | 16690 | 4 | — | 0230-area.js |
| showAreaMode | 16694 | 7 | — | 0230-area.js |
| setAreaMode | 16701 | 11 | — | 0230-area.js |
| revealArea | 16713 | 9 | — | 0230-area.js |
| computeAreaOnly | 16723 | 95 | — | 0230-area.js |
| seriesY | 16820 | 11 | — | 0230-area.js |
| drawArea | 16831 | 88 | — | 0230-area.js |
| fmtK | 16920 | 5 | — | 0230-area.js |
| revState | 16926 | 4 | — | 0230-area.js |
| revUndoable | 16930 | 12 | — | 0230-area.js |
| revRestore | 16942 | 7 | — | 0230-area.js |
| revOpen | 16950 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 16969 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 16970 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 16972 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 16977 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 16989 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 16992 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17005 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17020 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17069 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17076 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17083 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17094 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17117 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17138 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17152 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17162 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17166 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17221 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17223 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17369 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17396 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17487 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17633 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17665 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17678 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17694 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17695 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17697 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17709 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17722 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17729 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17733 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17744 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 17950 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 17967 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18133 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18151 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18154 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18178 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18198 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18205 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18230 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18243 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18309 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18422 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18457 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18470 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18500 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18522 | 1 | — | 0260-volume.js |
| shapeTo3d | 18524 | 7 | — | 0260-volume.js |
| buildVolume3d | 18531 | 143 | — | 0260-volume.js |
| volumeAuto | 18676 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18688 | 6 | — | 0260-volume.js |
| drawSphere | 18696 | 26 | — | 0260-volume.js |
| clearVolume | 18723 | 8 | — | 0260-volume.js |
| setVolumeShade | 18733 | 15 | — | 0260-volume.js |
| solidNow | 18756 | 7 | — | 0260-volume.js |
| showSolidValues | 18763 | 17 | — | 0260-volume.js |
| solidRefresh | 18781 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18786 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18793 | 30 | — | 0260-volume.js |
| volumeSetup | 18824 | 10 | — | 0260-volume.js |
| realRegion | 18844 | 10 | — | 0260-volume.js |
| findRealRegion | 18854 | 58 | — | 0260-volume.js |
| signChanges | 18913 | 9 | — | 0260-volume.js |
| polar | 18922 | 1 | — | 0260-volume.js |
| regionExpr | 18925 | 6 | — | 0260-volume.js |
| regionNumeric | 18933 | 10 | — | 0260-volume.js |
| regionDigits | 18944 | 1 | — | 0260-volume.js |
| regionExact | 18950 | 1 | — | 0260-volume.js |
| regionIntegral | 18953 | 8 | — | 0260-volume.js |
| aboutValue | 18962 | 1 | — | 0260-volume.js |
| computeVolume | 18965 | 32 | — | 0260-volume.js |
| encOffer | 19000 | 9 | — | 0260-volume.js |
| computeSurface | 19011 | 71 | — | 0260-volume.js |
| encD | 19105 | 1 | — | 0260-volume.js |
| encGrid | 19107 | 5 | — | 0260-volume.js |
| encParts | 19113 | 22 | — | 0260-volume.js |
| encEdge | 19137 | 14 | — | 0260-volume.js |
| nearSimples | 19152 | 12 | — | 0260-volume.js |
| nearSimple | 19164 | 1 | — | 0260-volume.js |
| shiftSq | 19166 | 1 | — | 0260-volume.js |
| encValues | 19168 | 1 | — | 0260-volume.js |
| encRound | 19170 | 39 | — | 0260-volume.js |
| encRect | 19211 | 33 | — | 0260-volume.js |
| encSum | 19246 | 28 | — | 0260-volume.js |
| encNumeric | 19276 | 6 | — | 0260-volume.js |
| encText | 19283 | 12 | — | 0260-volume.js |
| encExpr | 19297 | 13 | — | 0260-volume.js |
| encIntegral | 19312 | 20 | — | 0260-volume.js |
| encRegion | 19335 | 34 | — | 0260-volume.js |
| computeEnclosed | 19370 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19460 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19461 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19474 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19486 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19507 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19509 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19609 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19682 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19699 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19699 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19701 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19709 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19724 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19732 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19738 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19773 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19783 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19795 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 19879 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 19885 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 19894 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 19973 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 19975 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 19984 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20009 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20040 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20106 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20126 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20139 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20150 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20151 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20157 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20215 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20216 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20216 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20217 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20218 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20219 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20220 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20257 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20271 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20272 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20278 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20302 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20311 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20346 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20353 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20356 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20363 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20381 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20388 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20416 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20423 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20428 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20429 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20617 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20630 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20680 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20688 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20704 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20738 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20756 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20757 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20764 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20770 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20782 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20787 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20802 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20821 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20842 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 20892 | 10 | — | 0290-3d-plot-1.js |
| labText | 20903 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 20906 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 20907 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 20918 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 20933 | 4 | — | 0290-3d-plot-1.js |
| startFill | 20938 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 20957 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 20972 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21001 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21003 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21005 | 1 | — | 0290-3d-plot-1.js |
| digits | 21007 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21017 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21021 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21028 | 29 | — | 0290-3d-plot-1.js |
| digText | 21058 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21067 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21069 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21071 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21075 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21087 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21167 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21176 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21192 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21199 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21372 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21399 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21428 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21449 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21461 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21474 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21487 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21545 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21548 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21577 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21655 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21686 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21727 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21772 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21779 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21785 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21794 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21799 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21805 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21806 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21807 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21811 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21812 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21813 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21821 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21873 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 21897 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 21954 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 21984 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22017 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22041 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22048 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22107 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22114 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22325 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22344 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22387 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22390 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22391 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22393 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22397 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22403 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22518 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22567 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22587 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22722 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22735 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22792 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 22913 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23078 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23121 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23322 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23343 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23345 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23356 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23375 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23406 | 1 | — | 0310-3d-plot-3.js |
| pp | 23408 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23411 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23418 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23428 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23435 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23473 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23513 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23521 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23528 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23558 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23560 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23567 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23584 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23598 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23673 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23788 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23858 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 23887 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 23940 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 23965 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24024 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24036 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24288 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24292 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25079 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25092 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25113 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25144 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25364 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25365 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25367 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25376 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25377 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25379 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25382 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25383 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25389 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25400 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25401 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25414 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25447 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25461 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25481 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25504 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25528 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25548 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25565 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25570 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25576 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25590 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25591 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25608 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25634 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25645 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25669 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25682 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25708 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26248 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26254 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26256 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26275 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26333 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26337 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26343 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26351 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26363 | 199 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26565 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26627 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26630 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26633 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26634 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26635 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26661 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26668 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26680 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26689 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26709 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26732 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26738 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26742 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26761 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26799 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26843 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 26877 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 26879 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 26880 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 26886 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 26888 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 26900 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 26913 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 26925 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 26936 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 26955 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 26968 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 26990 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 26997 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27009 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27014 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27059 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27087 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27102 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27150 | 219 | — | 0370-volume-from-measured-values.js |
| showSphere | 27370 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27395 | 14 | — | 0380-user-definitions.js |
| noteNames | 27410 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27429 | 8 | — | 0380-user-definitions.js |
| noArgument | 27438 | 1 | — | 0380-user-definitions.js |
| savedForm | 27440 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27445 | 30 | — | 0380-user-definitions.js |
| renameDef | 27479 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27490 | 5 | — | 0380-user-definitions.js |
| defsNow | 27496 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27502 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27518 | 1 | — | 0380-user-definitions.js |
| openDefs | 27519 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27674 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27682 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27701 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27729 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27739 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27740 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27749 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27760 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27770 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27814 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27835 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27847 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27860 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 27873 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 27874 | 28 | — | 0400-history-search-selection.js |
| selKey | 27907 | 1 | — | 0400-history-search-selection.js |
| selJudge | 27908 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 27932 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 27957 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 27965 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 27994 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28002 | 12 | — | 0400-history-search-selection.js |
| selMore | 28014 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28087 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28092 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28104 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28105 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28121 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28130 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28160 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28174 | 7 | — | 0410-memory-keys.js |
| showMemory | 28181 | 10 | — | 0410-memory-keys.js |
| memOp | 28197 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28216 | 1 | — | 0410-memory-keys.js |
| memRecall | 28225 | 3 | — | 0410-memory-keys.js |
| memAdd | 28230 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28300 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28306 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28323 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28328 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28345 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28355 | 5 | — | 0420-what-is-new.js |
| CARDS | 28362 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28370 | 5 | — | 0420-what-is-new.js |
| closeNews | 28377 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28378 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28422 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28445 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28446 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28449 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28460 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28462 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28491 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28501 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28506 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28515 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28565 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28567 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28583 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28592 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28601 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28619 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28641 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28659 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28668 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28685 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28688 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28694 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28703 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28713 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28724 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28749 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28753 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28760 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28781 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28782 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28796 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28802 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28808 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28823 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 28927 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 28934 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 28962 | 4 | — | 0440-everyday-calculations.js |
| readBox | 28968 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 28977 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 28984 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 28991 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 28993 | 1 | — | 0440-everyday-calculations.js |
| decOf | 28999 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29004 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29009 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29010 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29011 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29020 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29025 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29036 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29043 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29067 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29070 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29087 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29118 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29125 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29128 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29131 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29135 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29146 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29165 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29387 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29405 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29407 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29415 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 29418 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29427 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29434 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29441 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29469 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29470 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29474 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29486 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29500 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29562 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29595 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29683 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29696 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29733 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29735 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29737 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29740 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29747 | 1 | — | 0440-everyday-calculations.js |
| grown | 29750 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29752 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29831 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29833 | 33 | — | 0440-everyday-calculations.js |
| investLine | 29872 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 29879 | 1 | — | 0445-everyday-calculations-2.js |
| money | 29881 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 29882 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 29884 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 29886 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 29888 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 29891 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 29895 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 29897 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 29898 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 29899 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 29901 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 29903 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 29916 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 29920 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 29921 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 29925 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 29984 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 29994 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30004 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30102 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30176 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30225 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30302 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30346 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30356 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30415 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30422 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30424 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30445 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30446 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30452 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30498 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30513 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30517 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30523 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30529 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30576 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30592 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30594 | 5 | — | 0460-statistics-1.js |
| statNum | 30600 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30615 | 5 | — | 0460-statistics-1.js |
| statVal | 30624 | 4 | — | 0460-statistics-1.js |
| statPlain | 30636 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30647 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30659 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30671 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30684 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30691 | 4 | — | 0460-statistics-1.js |
| statMedian | 30701 | 1 | — | 0460-statistics-1.js |
| statSum | 30705 | 5 | — | 0460-statistics-1.js |
| statOne | 30711 | 17 | — | 0460-statistics-1.js |
| allSame | 30731 | 1 | — | 0460-statistics-1.js |
| statLine | 30734 | 17 | — | 0460-statistics-1.js |
| statR2 | 30753 | 10 | — | 0460-statistics-1.js |
| statModels | 30764 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 30881 | 5 | — | 0460-statistics-1.js |
| noteAmount | 30895 | 1 | — | 0460-statistics-1.js |
| notePut | 30896 | 1 | — | 0460-statistics-1.js |
| noteSum | 30897 | 1 | — | 0460-statistics-1.js |
| noteExpand | 30898 | 21 | — | 0460-statistics-1.js |
| slipKey | 30947 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 30949 | 155 | — | 0460-statistics-1.js |
| importDecode | 31119 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31136 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31157 | 7 | — | 0460-statistics-1.js |
| importParse | 31165 | 33 | — | 0460-statistics-1.js |
| importFailText | 31198 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31209 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31224 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 31299 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31323 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31329 | 2 | — | 0460-statistics-1.js |
| noteWord | 31333 | 1 | — | 0460-statistics-1.js |
| noteUses | 31335 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31349 | 673 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32027 | 9 | — | 0460-statistics-1.js |
| DISTS | 32037 | 7 | — | 0460-statistics-1.js |
| distCheck | 32046 | 7 | — | 0460-statistics-1.js |
| distPdf | 32054 | 14 | — | 0460-statistics-1.js |
| distMoments | 32089 | 7 | — | 0470-statistics-2.js |
| distRange | 32096 | 8 | — | 0470-statistics-2.js |
| distExpr | 32110 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32127 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32170 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32198 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32214 | 8 | — | 0470-statistics-2.js |
| tickNum | 32222 | 1 | — | 0470-statistics-2.js |
| binStep | 32226 | 10 | — | 0470-statistics-2.js |
| statPoly | 32237 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32258 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32260 | 1 | — | 0470-statistics-2.js |
| statsNow | 32266 | 1 | — | 0470-statistics-2.js |
| statsWith | 32273 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32285 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32308 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32322 | 741 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33067 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33071 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33072 | 1 | — | 0470-statistics-2.js |
| unitKind | 33083 | 1 | — | 0470-statistics-2.js |
| convUnits | 33086 | 1 | — | 0470-statistics-2.js |
| unitShort | 33088 | 1 | — | 0470-statistics-2.js |
| unitName | 33090 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33092 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33093 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33095 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33097 | 4 | — | 0470-statistics-2.js |
| plainText | 33107 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33109 | 6 | — | 0470-statistics-2.js |
| currencySign | 33116 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33121 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33123 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33126 | 1 | — | 0470-statistics-2.js |
| unitParts | 33128 | 12 | — | 0470-statistics-2.js |
| unitFind | 33141 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33155 | 33 | — | 0470-statistics-2.js |
| openConverter | 33190 | 5 | — | 0470-statistics-2.js |
| convertPane | 33202 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33209 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33662 | 1 | — | 0480-tools-1.js |
| toolMatches | 33663 | 6 | — | 0480-tools-1.js |
| toolTexts | 33674 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33687 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33696 | 4 | — | 0480-tools-1.js |
| toolMoment | 33705 | 1 | — | 0480-tools-1.js |
| toolCopy | 33706 | 1 | — | 0480-tools-1.js |
| toolKeep | 33707 | 1 | — | 0480-tools-1.js |
| toolMemo | 33709 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33710 | 1 | — | 0480-tools-1.js |
| itApi | 33711 | 8 | — | 0480-tools-1.js |
| loadCAD | 33720 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33726 | 4 | — | 0480-tools-1.js |
| cadApi | 33730 | 12 | — | 0480-tools-1.js |
| openCAD | 33742 | 4 | — | 0480-tools-1.js |
| pickCad | 33748 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33773 | 8 | — | 0480-tools-1.js |
| cadArrived | 33781 | 26 | — | 0480-tools-1.js |
| loadAR | 33808 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33811 | 4 | — | 0480-tools-1.js |
| arApi | 33817 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33824 | 3 | — | 0480-tools-1.js |
| loadTech | 33830 | 4 | — | 0480-tools-1.js |
| jsonOf | 33834 | 1 | — | 0480-tools-1.js |
| techApi | 33835 | 23 | — | 0480-tools-1.js |
| openTech | 33858 | 3 | — | 0480-tools-1.js |
| openToolLine | 33862 | 1 | — | 0480-tools-1.js |
| itKindOf | 33867 | 15 | — | 0480-tools-1.js |
| itWork | 33882 | 4 | — | 0480-tools-1.js |
| itPreview | 33887 | 8 | — | 0480-tools-1.js |
| itCommit | 33896 | 11 | — | 0480-tools-1.js |
| updateItBand | 33910 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 33926 | 3 | — | 0480-tools-1.js |
| useTool | 33929 | 11 | — | 0480-tools-1.js |
| toolRow | 33940 | 5 | — | 0480-tools-1.js |
| openTools | 33945 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34011 | 2 | — | 0480-tools-1.js |
| PV | 34014 | 23 | — | 0480-tools-1.js |
| PHYS | 34039 | 144 | — | 0480-tools-1.js |
| sigDigits | 34184 | 8 | — | 0480-tools-1.js |
| sigRound | 34194 | 13 | — | 0480-tools-1.js |
| unitShow | 34208 | 1 | — | 0480-tools-1.js |
| supNum | 34209 | 1 | — | 0480-tools-1.js |
| unitDim | 34212 | 8 | — | 0480-tools-1.js |
| closedExpr | 34223 | 1 | — | 0480-tools-1.js |
| physValue | 34224 | 16 | — | 0480-tools-1.js |
| physParse | 34241 | 6 | — | 0480-tools-1.js |
| physSolve | 34253 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34300 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34497 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34498 | 1 | — | 0480-tools-1.js |
| prRng | 34501 | 5 | — | 0480-tools-1.js |
| prGcd | 34506 | 1 | — | 0480-tools-1.js |
| prQ | 34507 | 1 | — | 0480-tools-1.js |
| prQtext | 34508 | 1 | — | 0480-tools-1.js |
| prPoly | 34511 | 9 | — | 0480-tools-1.js |
| prMake | 34521 | 75 | — | 0480-tools-1.js |
| prSteps | 34597 | 1 | — | 0480-tools-1.js |
| prAsk | 34598 | 6 | — | 0480-tools-1.js |
| prAnswer | 34605 | 8 | — | 0480-tools-1.js |
| prParts | 34614 | 7 | — | 0480-tools-1.js |
| prJudge | 34622 | 23 | — | 0480-tools-1.js |
| prHint | 34646 | 11 | — | 0480-tools-1.js |
| prRedo | 34657 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34658 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34659 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34663 | 2 | — | 0480-tools-1.js |
| prIsIT | 34665 | 1 | — | 0480-tools-1.js |
| prSub | 34666 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34667 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34668 | 76 | — | 0480-tools-1.js |
| prAskIT | 34744 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34770 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34782 | 18 | — | 0480-tools-1.js |
| prHintIT | 34801 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34829 | 32 | — | 0480-tools-1.js |
| itGoName | 34977 | 6 | — | 0490-tools-2.js |
| itGo | 34983 | 4 | — | 0490-tools-2.js |
| itIndexInto | 34988 | 23 | — | 0490-tools-2.js |
| openITIndex | 35011 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35025 | 13 | — | 0490-tools-2.js |
| prPrint | 35038 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35048 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35158 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35242 | 1 | — | 0490-tools-2.js |
| cardOf | 35251 | 1 | — | 0490-tools-2.js |
| levelName | 35252 | 1 | — | 0490-tools-2.js |
| openLearn | 35253 | 30 | — | 0490-tools-2.js |
| cardGraph | 35284 | 37 | — | 0490-tools-2.js |
| cardExample | 35325 | 18 | — | 0490-tools-2.js |
| cardSection | 35343 | 1 | — | 0490-tools-2.js |
| symLearned | 35360 | 1 | — | 0490-tools-2.js |
| symDictInto | 35361 | 25 | — | 0490-tools-2.js |
| symExample | 35390 | 7 | — | 0490-tools-2.js |
| symSlider | 35398 | 28 | — | 0490-tools-2.js |
| openSymCard | 35427 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35454 | 33 | — | 0490-tools-2.js |
| openCard | 35488 | 34 | — | 0490-tools-2.js |
| autoArgs | 35523 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35524 | 27 | — | 0490-tools-2.js |
| keyWhere | 35555 | 8 | — | 0490-tools-2.js |
| howShown | 35563 | 1 | — | 0490-tools-2.js |
| howGo | 35564 | 1 | — | 0490-tools-2.js |
| howRow | 35565 | 9 | — | 0490-tools-2.js |
| cardForLine | 35575 | 24 | — | 0490-tools-2.js |
| cardKeys | 35600 | 1 | — | 0490-tools-2.js |
| cardHow | 35605 | 7 | — | 0490-tools-2.js |
| lsE | 35613 | 1 | — | 0490-tools-2.js |
| lsS | 35614 | 1 | — | 0490-tools-2.js |
| ownText | 35616 | 1 | — | 0490-tools-2.js |
| lessonFill | 35627 | 10 | — | 0490-tools-2.js |
| prHow | 35639 | 1 | — | 0490-tools-2.js |
| unitSheet | 35642 | 10 | — | 0490-tools-2.js |
| newestLine | 35655 | 1 | — | 0490-tools-2.js |
| openToolId | 35656 | 1 | — | 0490-tools-2.js |
| open3dTry | 35657 | 7 | — | 0490-tools-2.js |
| needLine | 35664 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35665 | 36 | — | 0490-tools-2.js |
| openAppCard | 35701 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35720 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35725 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35733 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35745 | 8 | — | 0500-lists.js |
| openLists | 35753 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35777 | 2 | — | 0510-result-actions.js |
| copyActs | 35779 | 1 | — | 0510-result-actions.js |
| valueSheet | 35780 | 6 | — | 0510-result-actions.js |
| resultSheet | 35794 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35807 | 7 | — | 0510-result-actions.js |
| keepResult | 35821 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 35996 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36204 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36247 | 1 | — | 0520-settings.js |
| updateChips | 36248 | 12 | — | 0520-settings.js |
| fitBar | 36268 | 6 | — | 0520-settings.js |
| fitEntry | 36293 | 27 | — | 0520-settings.js |
| fieldInSight | 36322 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36332 | 10 | — | 0520-settings.js |
| precisionOther | 36343 | 6 | — | 0520-settings.js |
| cycle | 36349 | 7 | — | 0520-settings.js |
| quickNow | 36360 | 1 | — | 0520-settings.js |
| quickSheet | 36361 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36383 | 6 | — | 0520-settings.js |
| saveSettings | 36394 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36412 | 5 | — | 0530-about.js |
| shareApp | 36418 | 6 | — | 0530-about.js |
| sendFeedback | 36426 | 9 | — | 0530-about.js |
| openAbout | 36435 | 51 | — | 0530-about.js |
| loadLicenses | 36487 | 10 | — | 0530-about.js |
| openLicenses | 36497 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36526 | 1 | — | 0540-pro.js |
| proPrompt | 36532 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36569 | 5 | — | 0540-pro.js |
| openTerms | 36577 | 1 | — | 0540-pro.js |
| cautionLine | 36583 | 4 | — | 0540-pro.js |
| joinSentences | 36588 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36593 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36605 | 1 | — | 0540-pro.js |
| PRO_LINE | 36607 | 24 | — | 0540-pro.js |
| PRO_INFO | 36632 | 32 | — | 0540-pro.js |
| proFeatures | 36668 | 7 | — | 0540-pro.js |
| proIco | 36698 | 6 | — | 0540-pro.js |
| freeFeatures | 36705 | 6 | — | 0540-pro.js |
| openPro | 36711 | 7 | — | 0540-pro.js |
| proStrip | 36722 | 18 | — | 0540-pro.js |
| fillPro | 36740 | 78 | — | 0540-pro.js |
| buyPro | 36818 | 4 | — | 0540-pro.js |
| restorePro | 36822 | 5 | — | 0540-pro.js |
| proChanged | 36828 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36844 | 30 | — | 0550-export.js |
| plainNumber | 36879 | 4 | — | 0550-export.js |
| clearHistImport | 36891 | 4 | histImport | 0550-export.js |
| importHistory | 36895 | 6 | histImport | 0550-export.js |
| csvContext | 36916 | 6 | — | 0550-export.js |
| readContext | 36922 | 13 | — | 0550-export.js |
| mapSnapshot | 36935 | 1 | — | 0550-export.js |
| fitFormOk | 36940 | 1 | — | 0550-export.js |
| histArith | 36941 | 1 | — | 0550-export.js |
| histValueOk | 36942 | 1 | — | 0550-export.js |
| saysExact | 36945 | 1 | — | 0550-export.js |
| keptValueOk | 36946 | 1 | — | 0550-export.js |
| histDec | 36954 | 1 | — | 0550-export.js |
| histKindCell | 36962 | 1 | — | 0550-export.js |
| histValueCell | 36970 | 1 | — | 0550-export.js |
| histSolFits | 36973 | 9 | — | 0550-export.js |
| histValueFits | 36985 | 21 | — | 0550-export.js |
| histToolFromFile | 37010 | 15 | — | 0550-export.js |
| exprForm | 37029 | 1 | — | 0550-export.js |
| histKeyExpr | 37030 | 1 | — | 0550-export.js |
| histFromComma | 37032 | 7 | — | 0550-export.js |
| histFromFile | 37043 | 6 | — | 0550-export.js |
| histExprFromFile | 37052 | 4 | — | 0550-export.js |
| histMinute | 37058 | 1 | — | 0550-export.js |
| histFileSame | 37071 | 23 | — | 0550-export.js |
| histAnswerKey | 37097 | 6 | — | 0550-export.js |
| histSameLine | 37106 | 2 | — | 0550-export.js |
| renumberRead | 37112 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37127 | 6 | — | 0550-export.js |
| parseHistoryFile | 37134 | 94 | — | 0550-export.js |
| histCsvKey | 37253 | 1 | — | 0550-export.js |
| readHistoryFile | 37262 | 85 | histPinned | 0550-export.js |
| historyFileText | 37351 | 1 | — | 0550-export.js |
| exportHistory | 37354 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37385 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37390 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37398 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37408 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37414 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37423 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37441 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37471 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37494 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37501 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37538 | 7 | — | 0570-back-pause.js |
| resetKeys | 37549 | 5 | — | 0570-back-pause.js |
| resetSheet | 37554 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37579 | 12 | — | 0570-back-pause.js |
| undoReady | 37593 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37597 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37599 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37602 | 7 | — | 0570-back-pause.js |
| resetAll | 37609 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37639 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37648 | 23 | — | 0570-back-pause.js |
| defsOf | 37671 | 1 | — | 0570-back-pause.js |
| namesGone | 37673 | 10 | — | 0570-back-pause.js |
| putBackLater | 37686 | 7 | — | 0570-back-pause.js |
| lostSheet | 37695 | 10 | — | 0570-back-pause.js |
| resetUndo | 37705 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37766 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37775 | 4 | — | 0570-back-pause.js |
| plainObj | 37779 | 1 | — | 0570-back-pause.js |
| keptInner | 37781 | 1 | — | 0570-back-pause.js |
| nameOk | 37783 | 1 | — | 0570-back-pause.js |
| textOk | 37784 | 1 | — | 0570-back-pause.js |
| defVarOk | 37785 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37786 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37789 | 2 | — | 0570-back-pause.js |
| backupValue | 37792 | 57 | — | 0570-back-pause.js |
| backupCheck | 37852 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 37901 | 4 | — | 0570-back-pause.js |
| utf8Size | 37926 | 10 | — | 0570-back-pause.js |
| megabytes | 37936 | 1 | — | 0570-back-pause.js |
| groupedInt | 37937 | 1 | — | 0570-back-pause.js |
| backupOver | 37939 | 35 | — | 0570-back-pause.js |
| backupData | 37975 | 24 | — | 0570-back-pause.js |
| backupExport | 37999 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38036 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38050 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38068 | 13 | — | 0570-back-pause.js |
| backupArrived | 38082 | 7 | — | 0570-back-pause.js |
| backupSheet | 38090 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38120 | 1 | — | 0570-back-pause.js |
| defineEach | 38122 | 13 | — | 0570-back-pause.js |
| backupApply | 38135 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38186 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38187 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38220 | 3 | — | 0580-boot.js |
| activeSkin | 38223 | 1 | — | 0580-boot.js |
| skinFace | 38225 | 6 | — | 0580-boot.js |
| openSettingAt | 38232 | 8 | — | 0580-boot.js |
| openThemes | 38241 | 5 | — | 0580-boot.js |
| closeSkinTip | 38251 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38252 | 21 | skinTip | 0580-boot.js |
| tellBars | 38276 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38286 | 7 | — | 0580-boot.js |
| addKeyHint | 38294 | 4 | — | 0580-boot.js |
| syncKeyHints | 38298 | 6 | — | 0580-boot.js |
| fitKeyHints | 38306 | 13 | — | 0580-boot.js |
| applyTheme | 38320 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38351 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38376 | 19 | — | 0580-boot.js |
| chooseLanguage | 38398 | 5 | — | 0580-boot.js |
| langAutoLabel | 38404 | 5 | — | 0580-boot.js |
| langAutoNote | 38409 | 1 | — | 0580-boot.js |
| setLanguage | 38410 | 25 | — | 0580-boot.js |
| boot | 38459 | 29 | — | 0580-boot.js |
| startupMark | 38493 | 8 | — | 0580-boot.js |
| startEngine | 38501 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
