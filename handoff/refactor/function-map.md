# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 38,711、ページの関数の一番上の関数 1,764、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24414 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32470 | 746 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31487 | 683 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 25830 | 530 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5620 | 271 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| modelOverlay | 24158 | 251 | 3D plot | 0310-3d-plot-3.js |
| buildConverter | 33362 | 247 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openSections | 27275 | 222 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29293 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14509 | 212 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36149 | 208 | settings | 0520-settings.js |
| curveSolidShape | 17866 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26485 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23243 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9529 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 34453 | 189 | tools | 0480-tools-1.js |
| build3d | 20551 | 187 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 22236 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21321 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18089 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 23035 | 161 | 3D plot | 0300-3d-plot-2.js |
| applyHistEdit | 11950 | 160 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| notePasteRead | 31085 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 27647 | 154 | user definitions | 0380-user-definitions.js |
| revShells | 17345 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| PHYS | 34192 | 144 | tools | 0480-tools-1.js |
| buildRevolution | 17609 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildVolume3d | 18653 | 143 | volume (3D graph) | 0260-volume.js |
| casTry | 4973 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15212 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12119 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1841 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2836 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 29530 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1663 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11271 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1848 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2341 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 27828 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8645 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2803 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 27941 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31359 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1845 | 57 | 2 | keepLine, releaseKept |
| histSel | 1823 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1850 | 8 | 2 | liveCell, liveCellOff |
| page | 2132 | 7 | 2 | setPage, settingsChanged |
| sugData | 13261 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1825 | 5 | 2 | memAdd, memOp |
| backupTip | 38338 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1823 | 4 | 2 | closeNews, showNews |
| fromBand | 1851 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5549 | 4 | 2 | commit, commitWork |
| ansLater | 566 | 3 | 2 | ansAgain, ansBack |
| committing | 5549 | 3 | 2 | commit, commitWork |
| skinTip | 38403 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1823 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1850 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1921 | 2 | 2 | autoFold, foldKeys |
| refitT | 836 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 917 | 1 | 2 | openSettings, saveSettings |
| livePending | 1849 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5549 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12608 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13261 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37041 | 1 | 2 | clearHistImport, importHistory |
| S | 885 | 81 | 1 | openSettings |
| NF | 949 | 45 | 1 | applyNumFmt |
| commaMode | 949 | 30 | 1 | applyNumFmt |
| engineReady | 3549 | 11 | 1 | startEngine |
| ansNos | 1681 | 10 | 1 | setAnsNos |
| PRO | 1226 | 6 | 1 | proChanged |
| keysFolded | 2385 | 6 | 1 | foldKeys |
| rpnKeys | 2296 | 5 | 1 | buildKeypad |
| dualKeys | 2341 | 5 | 1 | applyDualKeys |
| histTouching | 1864 | 4 | 1 | histTouchEnd |
| digitsSeen | 28719 | 4 | 1 | digitsMark |
| histReveal | 1854 | 3 | 1 | revealHistLine |
| pinch | 1981 | 3 | 1 | bindPinch |
| engineName | 36555 | 3 | 1 | startEngine |
| ansFromPage | 576 | 2 | 1 | setAnsFromPage |
| liveRes | 1849 | 2 | 1 | showPreview |
| progEl | 2513 | 2 | 1 | progBand |
| rpnEl | 2713 | 2 | 1 | rpnPaint |
| previewTimer | 3549 | 2 | 1 | exprChanged |
| busyTimer | 5549 | 2 | 1 | commitWork |
| flashTimer | 5914 | 2 | 1 | flashRecorded |
| iRad | 15618 | 2 | 1 | computeCurveSolid |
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
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 582 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 814 | 1 | — | 0040-settings.js |
| clampText | 815 | 1 | — | 0040-settings.js |
| textFactor | 816 | 1 | — | 0040-settings.js |
| textScale | 817 | 1 | — | 0040-settings.js |
| histScale | 818 | 1 | — | 0040-settings.js |
| wrapMode | 826 | 1 | — | 0040-settings.js |
| wrapChars | 827 | 1 | — | 0040-settings.js |
| applyWrap | 828 | 5 | — | 0040-settings.js |
| applyTextSize | 837 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 853 | 5 | refitT | 0040-settings.js |
| setTextFactor | 860 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 931 | 4 | — | 0050-number-format.js |
| localeFormat | 938 | 11 | — | 0050-number-format.js |
| groupLike | 956 | 14 | — | 0050-number-format.js |
| applyNumFmt | 971 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1003 | 14 | — | 0050-number-format.js |
| isDigit | 1017 | 1 | — | 0050-number-format.js |
| ungroupDots | 1023 | 5 | — | 0050-number-format.js |
| unApart | 1031 | 1 | — | 0050-number-format.js |
| toInternal | 1032 | 12 | — | 0050-number-format.js |
| basedPoint | 1045 | 1 | — | 0050-number-format.js |
| toDisplay | 1050 | 1 | — | 0050-number-format.js |
| answerDisplay | 1052 | 1 | — | 0050-number-format.js |
| withSigns | 1053 | 7 | — | 0050-number-format.js |
| displayed | 1060 | 8 | — | 0050-number-format.js |
| mathSource | 1085 | 13 | — | 0050-number-format.js |
| commaMath | 1099 | 17 | — | 0050-number-format.js |
| decSign | 1117 | 1 | — | 0050-number-format.js |
| digitSpaces | 1129 | 27 | — | 0050-number-format.js |
| groupedRun | 1159 | 11 | — | 0050-number-format.js |
| barsProblem | 1173 | 5 | — | 0050-number-format.js |
| formatProblem | 1179 | 35 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1227 | 8 | — | 0060-pro.js |
| proOffered | 1235 | 1 | — | 0060-pro.js |
| hasPro | 1236 | 1 | — | 0060-pro.js |
| proGate | 1307 | 6 | — | 0060-pro.js |
| maxPrecision | 1313 | 1 | — | 0060-pro.js |
| try3dLeft | 1323 | 4 | — | 0060-pro.js |
| can3d | 1327 | 1 | — | 0060-pro.js |
| may3d | 1329 | 1 | — | 0060-pro.js |
| open3dOk | 1331 | 6 | — | 0060-pro.js |
| startTry3d | 1337 | 6 | — | 0060-pro.js |
| endTry3d | 1344 | 7 | — | 0060-pro.js |
| showTry3d | 1351 | 1 | — | 0060-pro.js |
| trycadLeft | 1356 | 1 | — | 0060-pro.js |
| trycadMark | 1360 | 1 | — | 0060-pro.js |
| trycadWasOn | 1361 | 1 | — | 0060-pro.js |
| cadOk | 1362 | 12 | — | 0060-pro.js |
| endTrycad | 1374 | 6 | — | 0060-pro.js |
| left3d | 1382 | 6 | — | 0060-pro.js |
| reviewApi | 1412 | 4 | — | 0060-pro.js |
| reviewRec | 1416 | 1 | — | 0060-pro.js |
| installTime | 1424 | 6 | — | 0060-pro.js |
| reviewWhy | 1431 | 22 | — | 0060-pro.js |
| reviewMoment | 1454 | 6 | — | 0060-pro.js |
| askReview | 1460 | 6 | — | 0060-pro.js |
| reviewNote | 1466 | 1 | — | 0060-pro.js |
| noteUse | 1472 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1477 | 9 | — | 0060-pro.js |
| reviewDone | 1487 | 7 | — | 0060-pro.js |
| decimalsOnly | 1501 | 1 | — | 0060-pro.js |
| optsFor | 1502 | 4 | — | 0060-pro.js |
| addNotes | 1509 | 4 | — | 0060-pro.js |
| exactBeside | 1516 | 4 | — | 0060-pro.js |
| plainerForms | 1520 | 18 | — | 0060-pro.js |
| engineOpts | 1538 | 7 | — | 0060-pro.js |
| timeLimit | 1568 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1586 | 14 | — | 0070-history.js |
| histLineCheck | 1628 | 16 | — | 0070-history.js |
| validAnsNo | 1644 | 1 | — | 0070-history.js |
| histNoOf | 1662 | 1 | — | 0070-history.js |
| numberLines | 1665 | 6 | histNo | 0070-history.js |
| ansSkip | 1680 | 1 | — | 0070-history.js |
| setAnsNos | 1689 | 4 | ansNos | 0070-history.js |
| ansOf | 1695 | 13 | — | 0070-history.js |
| ansFollowHistory | 1710 | 9 | — | 0070-history.js |
| ansOfNow | 1720 | 7 | — | 0070-history.js |
| keepAsAns | 1729 | 15 | — | 0070-history.js |
| ansAgain | 1744 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1767 | 6 | — | 0070-history.js |
| ansNowAt | 1774 | 6 | — | 0070-history.js |
| toAsk | 1795 | 1 | — | 0070-history.js |
| askUses | 1796 | 16 | — | 0070-history.js |
| saveHistoryNow | 1813 | 1 | — | 0070-history.js |
| trimHistory | 1816 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1875 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1881 | 1 | — | 0080-elements-1.js |
| histUser | 1882 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1883 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1909 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1924 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1935 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1957 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1963 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1982 | 1 | — | 0080-elements-1.js |
| pinchApply | 1985 | 9 | — | 0080-elements-1.js |
| freezeLong | 1998 | 9 | — | 0080-elements-1.js |
| thawLong | 2007 | 1 | — | 0080-elements-1.js |
| bindPinch | 2008 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2118 | 1 | — | 0080-elements-1.js |
| makeKey | 2157 | 46 | — | 0080-elements-1.js |
| bindPress | 2206 | 25 | — | 0080-elements-1.js |
| openVarPop | 2234 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2246 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2252 | 1 | — | 0080-elements-1.js |
| symPage | 2256 | 23 | — | 0080-elements-1.js |
| symFields | 2280 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2297 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2343 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2366 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2367 | 12 | — | 0080-elements-1.js |
| foldKeys | 2386 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2402 | 35 | — | 0080-elements-1.js |
| setPage | 2437 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2450 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2463 | 9 | — | 0080-elements-1.js |
| progOn | 2483 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2484 | 4 | — | 0080-elements-1.js |
| progType | 2489 | 7 | — | 0080-elements-1.js |
| progInt | 2497 | 5 | — | 0080-elements-1.js |
| progParts | 2502 | 11 | — | 0080-elements-1.js |
| progBand | 2514 | 10 | progEl | 0080-elements-1.js |
| progSave | 2524 | 1 | — | 0080-elements-1.js |
| rpnClean | 2540 | 10 | — | 0080-elements-1.js |
| rpnItem | 2551 | 8 | — | 0080-elements-1.js |
| rpnLine | 2560 | 1 | — | 0080-elements-1.js |
| rpnFill | 2562 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2569 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2576 | 1 | — | 0080-elements-1.js |
| rpnSave | 2578 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2579 | 1 | — | 0080-elements-1.js |
| rpnKey | 2583 | 7 | — | 0080-elements-1.js |
| rpnArg | 2593 | 14 | — | 0080-elements-1.js |
| rpnWork | 2610 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2620 | 1 | — | 0080-elements-1.js |
| rpnTake | 2621 | 16 | — | 0080-elements-1.js |
| rpnOp | 2637 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2662 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2673 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2684 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2690 | 7 | — | 0080-elements-1.js |
| rpnShown | 2701 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2714 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2743 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2746 | 6 | — | 0080-elements-1.js |
| progRefresh | 2753 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2758 | 37 | — | 0080-elements-1.js |
| offerUndo | 2804 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2809 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2827 | 6 | — | 0080-elements-1.js |
| nfOpts | 2837 | 1 | — | 0080-elements-1.js |
| tgt | 2841 | 1 | — | 0080-elements-1.js |
| boxed | 2841 | 1 | — | 0080-elements-1.js |
| targetChanged | 2844 | 1 | — | 0080-elements-1.js |
| boxSelected | 2846 | 1 | — | 0080-elements-1.js |
| insert | 2849 | 34 | — | 0080-elements-1.js |
| naturalKey | 2888 | 17 | — | 0080-elements-1.js |
| naturalMove | 2907 | 11 | — | 0080-elements-1.js |
| mlOn | 2926 | 1 | — | 0080-elements-1.js |
| mlSetup | 2937 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 2968 | 1 | — | 0080-elements-1.js |
| mlDrawn | 2970 | 1 | — | 0080-elements-1.js |
| mlFromField | 2974 | 22 | — | 0080-elements-1.js |
| mlPlain | 2996 | 5 | — | 0080-elements-1.js |
| mlChanged | 3003 | 9 | — | 0080-elements-1.js |
| mlText | 3012 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3013 | 2 | — | 0080-elements-1.js |
| mlWords | 3016 | 5 | — | 0080-elements-1.js |
| mlInsert | 3022 | 14 | — | 0080-elements-1.js |
| mlAction | 3037 | 8 | — | 0080-elements-1.js |
| action | 3045 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3135 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3254 | 14 | — | 0080-elements-1.js |
| autosize | 3268 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3290 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3297 | 15 | — | 0080-elements-1.js |
| revealX | 3312 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3335 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3370 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3371 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3407 | 1 | — | 0086-key-modes.js |
| kmParen | 3409 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3415 | 5 | — | 0086-key-modes.js |
| kmBuild | 3420 | 12 | — | 0086-key-modes.js |
| kmTitle | 3432 | 1 | — | 0086-key-modes.js |
| kmChoose | 3433 | 5 | — | 0086-key-modes.js |
| kmSet | 3438 | 4 | — | 0086-key-modes.js |
| kmSync | 3443 | 22 | — | 0086-key-modes.js |
| kmLeave | 3466 | 1 | — | 0086-key-modes.js |
| focusExpr | 3467 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3481 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3500 | 9 | — | 0090-elements-2.js |
| givenExpr | 3516 | 23 | — | 0090-elements-2.js |
| normalizeField | 3539 | 7 | — | 0090-elements-2.js |
| noteField | 3556 | 9 | — | 0090-elements-2.js |
| stepField | 3565 | 13 | — | 0090-elements-2.js |
| syncTyping | 3580 | 1 | — | 0090-elements-2.js |
| exprChanged | 3581 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3602 | 1 | — | 0090-elements-2.js |
| asRead | 3603 | 1 | — | 0090-elements-2.js |
| treeProblem | 3605 | 23 | — | 0090-elements-2.js |
| isOpen | 3629 | 1 | — | 0090-elements-2.js |
| updateMathView | 3633 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3666 | 9 | — | 0090-elements-2.js |
| mathMarks | 3678 | 9 | — | 0090-elements-2.js |
| naturalSource | 3691 | 8 | — | 0090-elements-2.js |
| revealAt | 3699 | 10 | — | 0090-elements-2.js |
| revealIn | 3710 | 5 | — | 0090-elements-2.js |
| inputNotes | 3760 | 70 | — | 0090-elements-2.js |
| withNotes | 3832 | 10 | — | 0090-elements-2.js |
| previewFor | 3844 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3869 | 9 | — | 0090-elements-2.js |
| previewRefs | 3881 | 9 | — | 0090-elements-2.js |
| runPreview | 3890 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3927 | 16 | — | 0090-elements-2.js |
| resultOf | 3945 | 1 | — | 0090-elements-2.js |
| shownText | 3946 | 6 | — | 0090-elements-2.js |
| displayResult | 3952 | 6 | — | 0090-elements-2.js |
| copyResultText | 3960 | 5 | — | 0090-elements-2.js |
| latexOf | 3968 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4002 | 20 | — | 0090-elements-2.js |
| ungroupText | 4024 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4030 | 4 | — | 0090-elements-2.js |
| resultText | 4034 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4045 | 40 | — | 0090-elements-2.js |
| supText | 4098 | 1 | — | 0090-elements-2.js |
| topApprox | 4100 | 13 | — | 0090-elements-2.js |
| resultLines | 4114 | 7 | — | 0090-elements-2.js |
| hasUnits | 4122 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4128 | 7 | — | 0090-elements-2.js |
| numberNodes | 4138 | 41 | — | 0090-elements-2.js |
| plainInto | 4180 | 14 | — | 0090-elements-2.js |
| groupText | 4200 | 14 | — | 0090-elements-2.js |
| mathWords | 4218 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4282 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4313 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4350 | 7 | — | 0090-elements-2.js |
| showResult | 4357 | 20 | — | 0090-elements-2.js |
| showReply | 4377 | 1 | — | 0090-elements-2.js |
| fitLines | 4380 | 33 | — | 0090-elements-2.js |
| isMathWord | 4416 | 1 | — | 0090-elements-2.js |
| mathResult | 4419 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4630 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4631 | 6 | — | 0090-elements-2.js |
| argName | 4717 | 8 | — | 0090-elements-2.js |
| argNames | 4725 | 1 | — | 0090-elements-2.js |
| kindText | 4726 | 7 | — | 0090-elements-2.js |
| localMessage | 4735 | 16 | — | 0090-elements-2.js |
| sayable | 4759 | 1 | — | 0090-elements-2.js |
| POLE | 4760 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4761 | 1 | — | 0090-elements-2.js |
| typedCall | 4763 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4767 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4778 | 1 | — | 0100-giac-1.js |
| casKind | 4782 | 4 | — | 0100-giac-1.js |
| lateReply | 4786 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4788 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4801 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4802 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4812 | 7 | — | 0100-giac-1.js |
| casHint | 4820 | 13 | — | 0100-giac-1.js |
| casLoad | 4836 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4840 | 9 | — | 0100-giac-1.js |
| casFailText | 4851 | 1 | — | 0100-giac-1.js |
| casPlain | 4858 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4859 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4864 | 6 | — | 0100-giac-1.js |
| casChecks | 4873 | 1 | — | 0100-giac-1.js |
| casSame | 4874 | 1 | — | 0100-giac-1.js |
| casClose | 4874 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4875 | 1 | — | 0100-giac-1.js |
| casCheck | 4875 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4882 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4912 | 21 | — | 0100-giac-1.js |
| casAngled | 4938 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4944 | 16 | — | 0100-giac-1.js |
| casSigned | 4963 | 9 | — | 0100-giac-1.js |
| casTry | 4973 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5121 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5144 | 64 | — | 0100-giac-1.js |
| whyNone | 5209 | 6 | — | 0100-giac-1.js |
| topArgs | 5216 | 10 | — | 0100-giac-1.js |
| orderNote | 5228 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5231 | 1 | — | 0100-giac-1.js |
| engineForm | 5232 | 1 | — | 0100-giac-1.js |
| exactAgain | 5243 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5254 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5292 | 15 | — | 0100-giac-1.js |
| quantityName | 5307 | 1 | — | 0100-giac-1.js |
| dimText | 5309 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5321 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5331 | 11 | — | 0100-giac-1.js |
| targetOf | 5342 | 13 | — | 0100-giac-1.js |
| dimSum | 5356 | 1 | — | 0100-giac-1.js |
| powersOf | 5357 | 1 | — | 0100-giac-1.js |
| sourceOf | 5359 | 12 | — | 0100-giac-1.js |
| showUnitLine | 5402 | 25 | — | 0100-giac-1.js |
| showPreview | 5435 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5447 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5448 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5449 | 36 | — | 0100-giac-1.js |
| inchHint | 5488 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5502 | 1 | — | 0100-giac-1.js |
| symbolNote | 5505 | 21 | — | 0100-giac-1.js |
| inNote | 5527 | 4 | — | 0100-giac-1.js |
| inchNote | 5531 | 10 | — | 0100-giac-1.js |
| cutMessage | 5542 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5564 | 1 | — | 0100-giac-1.js |
| fieldStep | 5565 | 1 | — | 0100-giac-1.js |
| later | 5566 | 1 | — | 0100-giac-1.js |
| waits | 5567 | 1 | — | 0100-giac-1.js |
| commit | 5588 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5607 | 7 | — | 0100-giac-1.js |
| exactCame | 5617 | 3 | — | 0100-giac-1.js |
| commitWork | 5620 | 271 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5906 | 1 | — | 0100-giac-1.js |
| keptStale | 5907 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5911 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5915 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 5925 | 12 | — | 0100-giac-1.js |
| keepLine | 5937 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5978 | 20 | — | 0100-giac-1.js |
| releaseKept | 6000 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6032 | 1 | — | 0100-giac-1.js |
| keptCut | 6039 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6090 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6115 | 10 | defCount | 0100-giac-1.js |
| saveArgs | 6143 | 16 | — | 0100-giac-1.js |
| definitionMade | 6159 | 27 | — | 0100-giac-1.js |
| setInput | 6186 | 12 | — | 0100-giac-1.js |
| hasAns | 6204 | 1 | — | 0110-giac-2.js |
| ansResolved | 6205 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6226 | 7 | — | 0110-giac-2.js |
| announce | 6258 | 7 | — | 0110-giac-2.js |
| formBoxes | 6291 | 1 | — | 0110-giac-2.js |
| cfRow | 6293 | 1 | — | 0110-giac-2.js |
| cfCol | 6294 | 1 | — | 0110-giac-2.js |
| cfOp | 6295 | 1 | — | 0110-giac-2.js |
| cfBig | 6296 | 1 | — | 0110-giac-2.js |
| cfT | 6297 | 1 | — | 0110-giac-2.js |
| cfLbl | 6298 | 1 | — | 0110-giac-2.js |
| textWidth | 6398 | 1 | — | 0110-giac-2.js |
| cfTeX | 6400 | 1 | — | 0110-giac-2.js |
| renderTeX | 6401 | 4 | — | 0110-giac-2.js |
| scanBox | 6409 | 11 | — | 0110-giac-2.js |
| boxText | 6421 | 5 | — | 0110-giac-2.js |
| asUnknown | 6429 | 5 | — | 0110-giac-2.js |
| formUnknown | 6437 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6439 | 9 | — | 0110-giac-2.js |
| formVar | 6449 | 5 | — | 0110-giac-2.js |
| formValue | 6454 | 10 | — | 0110-giac-2.js |
| eqNames | 6465 | 4 | — | 0110-giac-2.js |
| countEq | 6469 | 1 | — | 0110-giac-2.js |
| formProblems | 6471 | 36 | — | 0110-giac-2.js |
| formMissing | 6508 | 9 | — | 0110-giac-2.js |
| openForm | 6518 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6641 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6703 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6727 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6777 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6781 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6816 | 7 | — | 0110-giac-2.js |
| showCellPos | 6823 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6828 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6857 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6867 | 1 | — | 0110-giac-2.js |
| buildEquations | 6868 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6902 | 2 | — | 0110-giac-2.js |
| removeEquation | 6904 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6915 | 6 | — | 0110-giac-2.js |
| eqSide | 6922 | 5 | — | 0110-giac-2.js |
| solveExpr | 6927 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6941 | 4 | — | 0110-giac-2.js |
| closeForm | 6945 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6957 | 4 | — | 0110-giac-2.js |
| focusBox | 6964 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6973 | 11 | — | 0110-giac-2.js |
| formEnter | 6987 | 17 | — | 0110-giac-2.js |
| formChanged | 7004 | 68 | — | 0110-giac-2.js |
| revealResult | 7076 | 14 | — | 0110-giac-2.js |
| formInsert | 7091 | 17 | — | 0110-giac-2.js |
| formCalculate | 7108 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7141 | 8 | — | 0110-giac-2.js |
| formRestore | 7149 | 8 | — | 0110-giac-2.js |
| formRemember | 7158 | 19 | — | 0110-giac-2.js |
| keepDraft | 7180 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7185 | 5 | — | 0110-giac-2.js |
| formStep | 7191 | 14 | — | 0110-giac-2.js |
| formClear | 7205 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7216 | 23 | — | 0110-giac-2.js |
| matrixCells | 7240 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7250 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7263 | 8 | — | 0110-giac-2.js |
| tableIn | 7280 | 18 | — | 0110-giac-2.js |
| splitRow | 7298 | 1 | — | 0110-giac-2.js |
| pasteValue | 7305 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7313 | 10 | — | 0110-giac-2.js |
| pastedValues | 7324 | 7 | — | 0110-giac-2.js |
| pastedCells | 7332 | 8 | — | 0110-giac-2.js |
| pasteText | 7342 | 6 | — | 0110-giac-2.js |
| clipApi | 7351 | 1 | — | 0110-giac-2.js |
| clipShow | 7354 | 4 | — | 0110-giac-2.js |
| clipLook | 7358 | 8 | — | 0110-giac-2.js |
| clipPaste | 7366 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7379 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7448 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7457 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7486 | 27 | — | 0110-giac-2.js |
| parseBlock | 7514 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7528 | 21 | — | 0110-giac-2.js |
| formPaste | 7549 | 28 | — | 0110-giac-2.js |
| splitTop | 7579 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7590 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7633 | 9 | — | 0110-giac-2.js |
| hasX | 7648 | 1 | — | 0110-giac-2.js |
| r6 | 7649 | 1 | — | 0110-giac-2.js |
| eqVars | 7650 | 4 | — | 0110-giac-2.js |
| formGraphable | 7654 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7674 | 12 | — | 0110-giac-2.js |
| around | 7686 | 1 | — | 0110-giac-2.js |
| pairText | 7687 | 1 | — | 0110-giac-2.js |
| formGraph | 7688 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7772 | 11 | — | 0120-giac-3.js |
| plotSystem | 7784 | 15 | — | 0120-giac-3.js |
| matrixRows | 7810 | 15 | — | 0120-giac-3.js |
| graphRoute | 7825 | 39 | — | 0120-giac-3.js |
| graphOf | 7864 | 23 | — | 0120-giac-3.js |
| graphLabel | 7888 | 2 | — | 0120-giac-3.js |
| plottable | 7895 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7904 | 1 | — | 0120-giac-3.js |
| beforeClose | 7906 | 4 | — | 0120-giac-3.js |
| selectBox | 7912 | 17 | — | 0120-giac-3.js |
| firstPart | 7931 | 1 | — | 0120-giac-3.js |
| referenceParts | 7945 | 1 | — | 0120-giac-3.js |
| referenceText | 7946 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7947 | 1 | — | 0120-giac-3.js |
| lineRefs | 7949 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7950 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 7977 | 1 | — | 0120-giac-3.js |
| resolveRefs | 7999 | 1 | — | 0120-giac-3.js |
| refsPut | 8001 | 22 | — | 0120-giac-3.js |
| putAns | 8027 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8038 | 1 | — | 0120-giac-3.js |
| isOwnName | 8049 | 1 | — | 0120-giac-3.js |
| ansApart | 8050 | 1 | — | 0120-giac-3.js |
| ansFixed | 8051 | 12 | — | 0120-giac-3.js |
| ansNot | 8063 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8077 | 1 | — | 0120-giac-3.js |
| hasConstant | 8110 | 4 | — | 0120-giac-3.js |
| rowValue | 8115 | 9 | — | 0120-giac-3.js |
| insertText | 8128 | 1 | — | 0120-giac-3.js |
| wrapValue | 8129 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8132 | 7 | — | 0120-giac-3.js |
| roundHowText | 8140 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8146 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8152 | 1 | — | 0120-giac-3.js |
| sureZeros | 8157 | 5 | — | 0120-giac-3.js |
| farFrom | 8163 | 8 | — | 0120-giac-3.js |
| halfUlp | 8172 | 1 | — | 0120-giac-3.js |
| keptValue | 8180 | 10 | — | 0120-giac-3.js |
| applyUnc | 8192 | 1 | — | 0120-giac-3.js |
| settlePM | 8197 | 1 | — | 0120-giac-3.js |
| settleUnc | 8202 | 23 | — | 0120-giac-3.js |
| pmRight | 8242 | 1 | — | 0120-giac-3.js |
| lossKind | 8243 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8258 | 1 | — | 0120-giac-3.js |
| lossFound | 8262 | 18 | — | 0120-giac-3.js |
| settleLoss | 8282 | 35 | — | 0120-giac-3.js |
| lossPreview | 8319 | 6 | — | 0120-giac-3.js |
| decParts | 8327 | 1 | — | 0120-giac-3.js |
| sigDigits | 8329 | 1 | — | 0120-giac-3.js |
| roundSig | 8331 | 1 | — | 0120-giac-3.js |
| decAgree | 8333 | 1 | — | 0120-giac-3.js |
| curPrecision | 8335 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8339 | 1 | — | 0120-giac-3.js |
| ansBack | 8355 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8373 | 1 | — | 0120-giac-3.js |
| bigGet | 8379 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8382 | 1 | — | 0120-giac-3.js |
| bigTried | 8383 | 1 | — | 0120-giac-3.js |
| hpGet | 8384 | 1 | — | 0120-giac-3.js |
| selUnc | 8388 | 5 | — | 0120-giac-3.js |
| lineUsable | 8394 | 1 | — | 0120-giac-3.js |
| refApprox | 8396 | 7 | — | 0120-giac-3.js |
| refineRefs | 8407 | 36 | — | 0120-giac-3.js |
| askExact | 8449 | 7 | — | 0120-giac-3.js |
| sameAsShown | 8457 | 10 | — | 0120-giac-3.js |
| knowSure | 8469 | 26 | — | 0120-giac-3.js |
| sureRefs | 8496 | 6 | — | 0120-giac-3.js |
| lineAgain | 8507 | 1 | — | 0120-giac-3.js |
| ungrouped | 8508 | 1 | — | 0120-giac-3.js |
| bigExact | 8509 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8550 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8562 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8568 | 4 | — | 0120-giac-3.js |
| insertResult | 8573 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8612 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8621 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8623 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8629 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8630 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8638 | 1 | — | 0120-giac-3.js |
| renderHistory | 8646 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8685 | 4 | — | 0120-giac-3.js |
| drawOlder | 8689 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8704 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8708 | 12 | — | 0120-giac-3.js |
| historyItem | 8721 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8784 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8810 | 16 | — | 0120-giac-3.js |
| oneItems | 8833 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8834 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8835 | 11 | — | 0120-giac-3.js |
| oneLines | 8846 | 14 | — | 0120-giac-3.js |
| edgeFade | 8862 | 6 | — | 0120-giac-3.js |
| fadeSel | 8872 | 1 | — | 0120-giac-3.js |
| fadesIn | 8873 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8886 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8898 | 27 | — | 0120-giac-3.js |
| placeNumbers | 8929 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 8981 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8982 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8990 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9025 | 1 | — | 0120-giac-3.js |
| historyMenu | 9026 | 93 | — | 0120-giac-3.js |
| functionOfX | 9122 | 8 | — | 0120-giac-3.js |
| outerParens | 9131 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9150 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9209 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9219 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9229 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9242 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9247 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9259 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9261 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9274 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9277 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9297 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9303 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9304 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9311 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9341 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9342 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9346 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9364 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9482 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9529 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9720 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9782 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9817 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9838 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 10952 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10966 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10969 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 10975 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10976 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10993 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10997 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10998 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11010 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11020 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11082 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11122 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11255 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11297 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11304 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11305 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11317 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11318 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11319 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11320 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11326 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11352 | 1 | — | 0150-a-line-of-the.js |
| addToolLine | 11363 | 14 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11377 | 61 | — | 0150-a-line-of-the.js |
| liveCell | 11445 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11487 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11496 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11505 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11514 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11524 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11540 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11548 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11554 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11570 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11575 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11587 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11588 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11590 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11593 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11599 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11612 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11613 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11615 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11622 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11640 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11651 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11656 | 10 | — | 0150-a-line-of-the.js |
| ownAns | 11670 | 12 | — | 0150-a-line-of-the.js |
| memValue | 11686 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11693 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11701 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11702 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11751 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11753 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11800 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11818 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11826 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11847 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11848 | 13 | — | 0150-a-line-of-the.js |
| redrawEntries | 11861 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 11877 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11911 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 11925 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 11932 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 11933 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 11945 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11950 | 160 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12111 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12121 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12139 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12148 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12169 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12175 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12196 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12202 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12212 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12227 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12259 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12264 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12303 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12333 | 4 | — | 0150-a-line-of-the.js |
| layers | 12337 | 17 | — | 0150-a-line-of-the.js |
| panel | 12356 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12401 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12476 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12484 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12501 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12552 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12582 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12609 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12614 | 14 | — | 0160-examples.js |
| runStarter | 12628 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12638 | 1 | — | 0160-examples.js |
| useExample | 12780 | 4 | — | 0160-examples.js |
| openExamples | 12784 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12820 | 8 | — | 0170-catalogs.js |
| readCatalog | 12828 | 32 | — | 0170-catalogs.js |
| addPrefixed | 12882 | 8 | — | 0170-catalogs.js |
| addCurrencies | 12890 | 7 | — | 0170-catalogs.js |
| catName | 12938 | 1 | — | 0170-catalogs.js |
| openCatalog | 13100 | 68 | — | 0170-catalogs.js |
| localName | 13173 | 8 | — | 0170-catalogs.js |
| catalogRow | 13181 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13221 | 6 | — | 0170-catalogs.js |
| argSep | 13229 | 1 | — | 0170-catalogs.js |
| syntaxText | 13230 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13241 | 4 | — | 0170-catalogs.js |
| useItem | 13245 | 5 | — | 0170-catalogs.js |
| unitText | 13288 | 5 | — | 0170-catalogs.js |
| loadSugData | 13293 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13300 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13328 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13344 | 15 | — | 0170-catalogs.js |
| unitsIn | 13361 | 14 | — | 0170-catalogs.js |
| unitNote | 13375 | 1 | — | 0170-catalogs.js |
| conversionChips | 13403 | 13 | — | 0170-catalogs.js |
| nameChips | 13418 | 40 | — | 0170-catalogs.js |
| unitCategory | 13459 | 4 | — | 0170-catalogs.js |
| showSuggest | 13463 | 11 | — | 0170-catalogs.js |
| applySuggest | 13475 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13502 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13544 | 62 | — | 0170-catalogs.js |
| argContext | 13612 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13630 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13667 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13699 | 1 | — | 0180-plot.js |
| topParts | 13701 | 12 | — | 0180-plot.js |
| topEquals | 13714 | 9 | — | 0180-plot.js |
| polarText | 13724 | 1 | — | 0180-plot.js |
| lineItems | 13726 | 28 | — | 0180-plot.js |
| equal2dKey | 13758 | 1 | — | 0180-plot.js |
| equal2dFor | 13759 | 9 | — | 0180-plot.js |
| plotItems | 13768 | 7 | — | 0180-plot.js |
| itemDefines | 13778 | 1 | — | 0180-plot.js |
| boxKind | 13793 | 1 | — | 0180-plot.js |
| tRange | 13795 | 1 | — | 0180-plot.js |
| sampleCurve | 13797 | 28 | — | 0180-plot.js |
| marchCells | 13827 | 48 | — | 0180-plot.js |
| gridAxis | 13875 | 1 | — | 0180-plot.js |
| computeImplicit | 13877 | 50 | — | 0180-plot.js |
| implicitWindow | 13928 | 8 | — | 0180-plot.js |
| shownExpr | 13939 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13951 | 1 | — | 0190-sliders.js |
| fkLetters | 13954 | 4 | — | 0190-sliders.js |
| sliderLetters | 13958 | 10 | — | 0190-sliders.js |
| withSliders | 13969 | 4 | — | 0190-sliders.js |
| sliderOf | 13976 | 9 | — | 0190-sliders.js |
| sliderSet | 13985 | 5 | — | 0190-sliders.js |
| sliderValues | 13990 | 5 | — | 0190-sliders.js |
| sliderShown | 13995 | 1 | — | 0190-sliders.js |
| sliderBox | 13998 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14126 | 22 | — | 0190-sliders.js |
| sliderGif | 14150 | 39 | — | 0190-sliders.js |
| frameWithBand | 14190 | 12 | — | 0190-sliders.js |
| closedCurve | 14204 | 6 | — | 0190-sliders.js |
| selfCrossings | 14216 | 35 | — | 0190-sliders.js |
| crossesItself | 14251 | 40 | — | 0190-sliders.js |
| polarCover | 14300 | 42 | — | 0190-sliders.js |
| overlapShare | 14342 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14382 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14413 | 1 | — | 0190-sliders.js |
| curveValue | 14414 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14435 | 23 | — | 0190-sliders.js |
| computeCurves | 14458 | 12 | — | 0190-sliders.js |
| curvesBox | 14471 | 8 | — | 0190-sliders.js |
| drawCurves | 14479 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14499 | 10 | — | 0190-sliders.js |
| openPlot | 14509 | 212 | — | 0190-sliders.js |
| openPlotWith | 14729 | 30 | — | 0190-sliders.js |
| askEngine | 14764 | 4 | — | 0190-sliders.js |
| askNumber | 14773 | 4 | — | 0190-sliders.js |
| askText | 14779 | 1 | — | 0190-sliders.js |
| withoutC | 14783 | 8 | — | 0190-sliders.js |
| applyPending | 14792 | 45 | — | 0190-sliders.js |
| compute | 14837 | 98 | — | 0190-sliders.js |
| autoView | 14935 | 50 | — | 0190-sliders.js |
| ctlRoom | 14986 | 4 | — | 0190-sliders.js |
| withoutRoom | 14991 | 5 | — | 0190-sliders.js |
| gifRoom | 14997 | 5 | — | 0190-sliders.js |
| niceStep | 15002 | 6 | — | 0190-sliders.js |
| fmt | 15009 | 7 | — | 0190-sliders.js |
| gridValues | 15018 | 8 | — | 0190-sliders.js |
| viewOk | 15027 | 4 | — | 0190-sliders.js |
| draw | 15031 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15142 | 27 | — | 0190-sliders.js |
| shortValue | 15171 | 10 | — | 0190-sliders.js |
| zoom | 15181 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15212 | 134 | — | 0190-sliders.js |
| showPoint | 15346 | 22 | — | 0190-sliders.js |
| setItems | 15369 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15401 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15449 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15450 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15455 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15471 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15475 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15476 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15491 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15520 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15530 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15555 | 51 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15616 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15621 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15622 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15624 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15628 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15639 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15650 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15660 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15686 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15704 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 15728 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 15740 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 15749 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 15752 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 15754 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 15762 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 15782 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 15805 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 15813 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 15815 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 15829 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 15855 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 15857 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 15863 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 15878 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 15886 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 15888 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 15908 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 15931 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 15937 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 15944 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 15966 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 15997 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16003 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16013 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16045 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16065 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16067 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16077 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16095 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16103 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16110 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16127 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16139 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16152 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16154 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16159 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16165 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16166 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16168 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16169 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16176 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16186 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16194 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16246 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16251 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16259 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16274 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16306 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16374 | 62 | — | 0230-area.js |
| syncAreaBox | 16437 | 8 | — | 0230-area.js |
| setAreaOpen | 16447 | 11 | — | 0230-area.js |
| revToggled | 16460 | 11 | — | 0230-area.js |
| revFailed | 16479 | 6 | — | 0230-area.js |
| revLit | 16485 | 1 | — | 0230-area.js |
| revTo3d | 16486 | 25 | — | 0230-area.js |
| revHint | 16513 | 13 | — | 0230-area.js |
| revReady | 16528 | 7 | — | 0230-area.js |
| buildShapes | 16539 | 27 | — | 0230-area.js |
| buildShapes2d | 16566 | 1 | — | 0230-area.js |
| drawShape2d | 16569 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16581 | 23 | — | 0230-area.js |
| areaG | 16604 | 1 | — | 0230-area.js |
| areaTyped | 16608 | 1 | — | 0230-area.js |
| areaPairChanged | 16609 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16681 | 16 | — | 0230-area.js |
| findCrossings | 16701 | 44 | — | 0230-area.js |
| crossingsOver | 16748 | 12 | — | 0230-area.js |
| niceNumber | 16762 | 14 | — | 0230-area.js |
| short | 16776 | 1 | — | 0230-area.js |
| splitRoots | 16778 | 8 | — | 0230-area.js |
| computeArea | 16789 | 11 | — | 0230-area.js |
| areaNotDrawn | 16801 | 10 | — | 0230-area.js |
| areaKey | 16812 | 4 | — | 0230-area.js |
| showAreaMode | 16816 | 7 | — | 0230-area.js |
| setAreaMode | 16823 | 11 | — | 0230-area.js |
| revealArea | 16835 | 9 | — | 0230-area.js |
| computeAreaOnly | 16845 | 95 | — | 0230-area.js |
| seriesY | 16942 | 11 | — | 0230-area.js |
| drawArea | 16953 | 88 | — | 0230-area.js |
| fmtK | 17042 | 5 | — | 0230-area.js |
| revState | 17048 | 4 | — | 0230-area.js |
| revUndoable | 17052 | 12 | — | 0230-area.js |
| revRestore | 17064 | 7 | — | 0230-area.js |
| revOpen | 17072 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17091 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17092 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17094 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17099 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17111 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17114 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17127 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17142 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17191 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17198 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17205 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17216 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17239 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17260 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17274 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17284 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17288 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17343 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17345 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17491 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17518 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17609 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 17755 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 17787 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 17800 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 17816 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 17817 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 17819 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 17831 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 17844 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 17851 | 4 | — | 0240-solids-of-revolution.js |
| radText | 17855 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 17866 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18072 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18089 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18255 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18273 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18276 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18300 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18320 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18327 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18352 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18365 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18431 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18544 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18579 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18592 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18622 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18644 | 1 | — | 0260-volume.js |
| shapeTo3d | 18646 | 7 | — | 0260-volume.js |
| buildVolume3d | 18653 | 143 | — | 0260-volume.js |
| volumeAuto | 18798 | 10 | — | 0260-volume.js |
| volumeAndSurface | 18810 | 6 | — | 0260-volume.js |
| drawSphere | 18818 | 26 | — | 0260-volume.js |
| clearVolume | 18845 | 8 | — | 0260-volume.js |
| setVolumeShade | 18855 | 15 | — | 0260-volume.js |
| solidNow | 18878 | 7 | — | 0260-volume.js |
| showSolidValues | 18885 | 17 | — | 0260-volume.js |
| solidRefresh | 18903 | 4 | — | 0260-volume.js |
| closeVolumeBox | 18908 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 18915 | 30 | — | 0260-volume.js |
| volumeSetup | 18946 | 10 | — | 0260-volume.js |
| realRegion | 18966 | 10 | — | 0260-volume.js |
| findRealRegion | 18976 | 58 | — | 0260-volume.js |
| signChanges | 19035 | 9 | — | 0260-volume.js |
| polar | 19044 | 1 | — | 0260-volume.js |
| regionExpr | 19047 | 6 | — | 0260-volume.js |
| regionNumeric | 19055 | 10 | — | 0260-volume.js |
| regionDigits | 19066 | 1 | — | 0260-volume.js |
| regionExact | 19072 | 1 | — | 0260-volume.js |
| regionIntegral | 19075 | 8 | — | 0260-volume.js |
| aboutValue | 19084 | 1 | — | 0260-volume.js |
| computeVolume | 19087 | 32 | — | 0260-volume.js |
| encOffer | 19122 | 9 | — | 0260-volume.js |
| computeSurface | 19133 | 71 | — | 0260-volume.js |
| encD | 19227 | 1 | — | 0260-volume.js |
| encGrid | 19229 | 5 | — | 0260-volume.js |
| encParts | 19235 | 22 | — | 0260-volume.js |
| encEdge | 19259 | 14 | — | 0260-volume.js |
| nearSimples | 19274 | 12 | — | 0260-volume.js |
| nearSimple | 19286 | 1 | — | 0260-volume.js |
| shiftSq | 19288 | 1 | — | 0260-volume.js |
| encValues | 19290 | 1 | — | 0260-volume.js |
| encRound | 19292 | 39 | — | 0260-volume.js |
| encRect | 19333 | 33 | — | 0260-volume.js |
| encSum | 19368 | 28 | — | 0260-volume.js |
| encNumeric | 19398 | 6 | — | 0260-volume.js |
| encText | 19405 | 12 | — | 0260-volume.js |
| encExpr | 19419 | 13 | — | 0260-volume.js |
| encIntegral | 19434 | 20 | — | 0260-volume.js |
| encRegion | 19457 | 34 | — | 0260-volume.js |
| computeEnclosed | 19492 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19582 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19583 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19596 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19608 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19629 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19631 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 19731 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 19804 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 19821 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 19821 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 19823 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 19831 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 19846 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 19854 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 19860 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 19895 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 19905 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 19917 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20001 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20007 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20016 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20095 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20097 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20106 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20131 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20162 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20228 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20248 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20261 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20272 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20273 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20279 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20337 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20338 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20338 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20339 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20340 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20341 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20342 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20379 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20393 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20394 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20400 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20424 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20433 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20468 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20475 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20478 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20485 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20503 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20510 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20538 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20545 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20550 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20551 | 187 | — | 0290-3d-plot-1.js |
| zRange3d | 20739 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 20752 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 20802 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 20810 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 20826 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 20860 | 16 | — | 0290-3d-plot-1.js |
| realHost | 20878 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 20879 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 20886 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 20892 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 20904 | 5 | — | 0290-3d-plot-1.js |
| openReal | 20909 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 20924 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 20943 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 20964 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21014 | 10 | — | 0290-3d-plot-1.js |
| labText | 21025 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21028 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21029 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21040 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21055 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21060 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21079 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21094 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21123 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21125 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21127 | 1 | — | 0290-3d-plot-1.js |
| digits | 21129 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21139 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21143 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21150 | 29 | — | 0290-3d-plot-1.js |
| digText | 21180 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21189 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21191 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21193 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21197 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21209 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21289 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21298 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21314 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21321 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21494 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21521 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21550 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21571 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21583 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21596 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21609 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21667 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21670 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21699 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 21777 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 21808 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 21849 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 21894 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 21901 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 21907 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 21916 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 21921 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 21927 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 21928 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 21929 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 21933 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 21934 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 21935 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 21943 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 21995 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22019 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22076 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22106 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22139 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22163 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22170 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22229 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22236 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22447 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22466 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22509 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22512 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22513 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22515 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22519 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22525 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22640 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22689 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 22709 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 22844 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 22857 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 22914 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23035 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23200 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23243 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23444 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23465 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23467 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23478 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23497 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23528 | 1 | — | 0310-3d-plot-3.js |
| pp | 23530 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23533 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23540 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23550 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23557 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23595 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23635 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23643 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23650 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23680 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23682 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23689 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23706 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 23720 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 23795 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 23910 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 23980 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24009 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24062 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24087 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24146 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24158 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24410 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24414 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25201 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25214 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25235 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25266 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25486 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25487 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25489 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25498 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25499 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25501 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25504 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25505 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25511 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25522 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25523 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25536 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25569 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25583 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25603 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25626 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25650 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25670 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25687 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25692 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25698 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 25712 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 25713 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 25730 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 25756 | 8 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 25767 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 25791 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 25804 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 25830 | 530 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26370 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26376 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26378 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26397 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26455 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26459 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26465 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26473 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26485 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26690 | 55 | savingWhat, sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 26752 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 26755 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 26758 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 26759 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 26760 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 26786 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 26793 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 26805 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 26814 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 26834 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 26857 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 26863 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 26867 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 26886 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 26924 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 26968 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27002 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27004 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27005 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27011 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27013 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27025 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27038 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27050 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27061 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27080 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27093 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27115 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27122 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27134 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27139 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27184 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27212 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27227 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27275 | 222 | — | 0370-volume-from-measured-values.js |
| showSphere | 27498 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27523 | 14 | — | 0380-user-definitions.js |
| noteNames | 27538 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27557 | 8 | — | 0380-user-definitions.js |
| noArgument | 27566 | 1 | — | 0380-user-definitions.js |
| savedForm | 27568 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27573 | 30 | — | 0380-user-definitions.js |
| renameDef | 27607 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27618 | 5 | — | 0380-user-definitions.js |
| defsNow | 27624 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27630 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 27646 | 1 | — | 0380-user-definitions.js |
| openDefs | 27647 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 27802 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 27810 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 27829 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 27857 | 1 | — | 0400-history-search-selection.js |
| foundLines | 27867 | 1 | — | 0400-history-search-selection.js |
| selectFound | 27868 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 27877 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 27888 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 27898 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 27942 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 27963 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 27975 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 27988 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28001 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28002 | 28 | — | 0400-history-search-selection.js |
| selKey | 28035 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28036 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28060 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28085 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28093 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28122 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28130 | 12 | — | 0400-history-search-selection.js |
| selMore | 28142 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28215 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28220 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28232 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28233 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28249 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28258 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28288 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28302 | 7 | — | 0410-memory-keys.js |
| showMemory | 28309 | 10 | — | 0410-memory-keys.js |
| memOp | 28325 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28344 | 1 | — | 0410-memory-keys.js |
| memRecall | 28353 | 3 | — | 0410-memory-keys.js |
| memAdd | 28358 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28428 | 6 | — | 0420-what-is-new.js |
| NEWS_23 | 28434 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28451 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28456 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28473 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28483 | 5 | — | 0420-what-is-new.js |
| CARDS | 28490 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28498 | 5 | — | 0420-what-is-new.js |
| closeNews | 28505 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28506 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28550 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28573 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28574 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28577 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28588 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28590 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28619 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 28629 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 28634 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 28643 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 28693 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 28695 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 28711 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 28720 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 28729 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 28747 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 28769 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 28787 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 28796 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 28813 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 28816 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 28822 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 28831 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 28841 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 28852 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 28877 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 28881 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 28888 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 28909 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 28910 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 28924 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 28930 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 28936 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 28951 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29055 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29062 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29090 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29096 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29105 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29112 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29119 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29121 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29127 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29132 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29137 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29138 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29139 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29148 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29153 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29164 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29171 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29195 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29198 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29215 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29246 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29253 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29256 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29259 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29263 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29274 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29293 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29515 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29533 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29535 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29543 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29547 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29554 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29563 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29570 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29577 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 29605 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29606 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29610 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 29622 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 29636 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 29698 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 29731 | 80 | — | 0440-everyday-calculations.js |
| splitExact | 29819 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 29832 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 29869 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 29871 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 29873 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 29876 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 29883 | 1 | — | 0440-everyday-calculations.js |
| grown | 29886 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 29888 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 29967 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 29969 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30008 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30015 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30017 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30018 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30020 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30020 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30022 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30024 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30027 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30031 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30031 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30033 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30034 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30035 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30037 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30039 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30052 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30056 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30057 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30061 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30120 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30130 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30140 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30238 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30312 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30361 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30438 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30482 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30492 | 55 | — | 0445-everyday-calculations-2.js |
| eraOf | 30551 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30558 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30560 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30580 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30581 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30582 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30584 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30587 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30588 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 30634 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 30649 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 30653 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 30659 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 30665 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 30712 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 30728 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 30730 | 5 | — | 0460-statistics-1.js |
| statNum | 30736 | 12 | — | 0460-statistics-1.js |
| statNumAll | 30751 | 5 | — | 0460-statistics-1.js |
| statVal | 30760 | 4 | — | 0460-statistics-1.js |
| statPlain | 30772 | 3 | — | 0460-statistics-1.js |
| statTextTo | 30783 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 30795 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 30807 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 30820 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 30827 | 4 | — | 0460-statistics-1.js |
| statMedian | 30837 | 1 | — | 0460-statistics-1.js |
| statSum | 30841 | 5 | — | 0460-statistics-1.js |
| statOne | 30847 | 17 | — | 0460-statistics-1.js |
| allSame | 30867 | 1 | — | 0460-statistics-1.js |
| statLine | 30870 | 17 | — | 0460-statistics-1.js |
| statR2 | 30889 | 10 | — | 0460-statistics-1.js |
| statModels | 30900 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31017 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31031 | 1 | — | 0460-statistics-1.js |
| notePut | 31032 | 1 | — | 0460-statistics-1.js |
| noteSum | 31033 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31034 | 21 | — | 0460-statistics-1.js |
| slipKey | 31083 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31085 | 155 | — | 0460-statistics-1.js |
| importDecode | 31255 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31273 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31294 | 7 | — | 0460-statistics-1.js |
| importParse | 31302 | 33 | — | 0460-statistics-1.js |
| importFailText | 31335 | 9 | — | 0460-statistics-1.js |
| messageSheet | 31346 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31361 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31437 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31461 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31467 | 2 | — | 0460-statistics-1.js |
| noteWord | 31471 | 1 | — | 0460-statistics-1.js |
| noteUses | 31473 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31487 | 683 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 32175 | 9 | — | 0460-statistics-1.js |
| DISTS | 32185 | 7 | — | 0460-statistics-1.js |
| distCheck | 32194 | 7 | — | 0460-statistics-1.js |
| distPdf | 32202 | 14 | — | 0460-statistics-1.js |
| distMoments | 32237 | 7 | — | 0470-statistics-2.js |
| distRange | 32244 | 8 | — | 0470-statistics-2.js |
| distExpr | 32258 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32275 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32318 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32346 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32362 | 8 | — | 0470-statistics-2.js |
| tickNum | 32370 | 1 | — | 0470-statistics-2.js |
| binStep | 32374 | 10 | — | 0470-statistics-2.js |
| statPoly | 32385 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32406 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32408 | 1 | — | 0470-statistics-2.js |
| statsNow | 32414 | 1 | — | 0470-statistics-2.js |
| statsWith | 32421 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32433 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32456 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32470 | 746 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33220 | 4 | — | 0470-statistics-2.js |
| fuelTo | 33224 | 1 | — | 0470-statistics-2.js |
| fuelFrom | 33225 | 1 | — | 0470-statistics-2.js |
| unitKind | 33236 | 1 | — | 0470-statistics-2.js |
| convUnits | 33239 | 1 | — | 0470-statistics-2.js |
| unitShort | 33241 | 1 | — | 0470-statistics-2.js |
| unitName | 33243 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33245 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33246 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33248 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33250 | 4 | — | 0470-statistics-2.js |
| plainText | 33260 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33262 | 6 | — | 0470-statistics-2.js |
| currencySign | 33269 | 4 | — | 0470-statistics-2.js |
| unitFlag | 33274 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33276 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33279 | 1 | — | 0470-statistics-2.js |
| unitParts | 33281 | 12 | — | 0470-statistics-2.js |
| unitFind | 33294 | 13 | — | 0470-statistics-2.js |
| pickUnit | 33308 | 33 | — | 0470-statistics-2.js |
| openConverter | 33343 | 5 | — | 0470-statistics-2.js |
| convertPane | 33355 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33362 | 247 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 33815 | 1 | — | 0480-tools-1.js |
| toolMatches | 33816 | 6 | — | 0480-tools-1.js |
| toolTexts | 33827 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 33840 | 1 | — | 0480-tools-1.js |
| loadIT0 | 33849 | 4 | — | 0480-tools-1.js |
| toolMoment | 33858 | 1 | — | 0480-tools-1.js |
| toolCopy | 33859 | 1 | — | 0480-tools-1.js |
| toolKeep | 33860 | 1 | — | 0480-tools-1.js |
| toolMemo | 33862 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 33863 | 1 | — | 0480-tools-1.js |
| itApi | 33864 | 8 | — | 0480-tools-1.js |
| loadCAD | 33873 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 33879 | 4 | — | 0480-tools-1.js |
| cadApi | 33883 | 12 | — | 0480-tools-1.js |
| openCAD | 33895 | 4 | — | 0480-tools-1.js |
| pickCad | 33901 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 33926 | 8 | — | 0480-tools-1.js |
| cadArrived | 33934 | 26 | — | 0480-tools-1.js |
| loadAR | 33961 | 1 | — | 0480-tools-1.js |
| loadAR0 | 33964 | 4 | — | 0480-tools-1.js |
| arApi | 33970 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 33977 | 3 | — | 0480-tools-1.js |
| loadTech | 33983 | 4 | — | 0480-tools-1.js |
| jsonOf | 33987 | 1 | — | 0480-tools-1.js |
| techApi | 33988 | 23 | — | 0480-tools-1.js |
| openTech | 34011 | 3 | — | 0480-tools-1.js |
| openToolLine | 34015 | 1 | — | 0480-tools-1.js |
| itKindOf | 34020 | 15 | — | 0480-tools-1.js |
| itWork | 34035 | 4 | — | 0480-tools-1.js |
| itPreview | 34040 | 8 | — | 0480-tools-1.js |
| itCommit | 34049 | 11 | — | 0480-tools-1.js |
| updateItBand | 34063 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34079 | 3 | — | 0480-tools-1.js |
| useTool | 34082 | 11 | — | 0480-tools-1.js |
| toolRow | 34093 | 5 | — | 0480-tools-1.js |
| openTools | 34098 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34164 | 2 | — | 0480-tools-1.js |
| PV | 34167 | 23 | — | 0480-tools-1.js |
| PHYS | 34192 | 144 | — | 0480-tools-1.js |
| sigDigits | 34337 | 8 | — | 0480-tools-1.js |
| sigRound | 34347 | 13 | — | 0480-tools-1.js |
| unitShow | 34361 | 1 | — | 0480-tools-1.js |
| supNum | 34362 | 1 | — | 0480-tools-1.js |
| unitDim | 34365 | 8 | — | 0480-tools-1.js |
| closedExpr | 34376 | 1 | — | 0480-tools-1.js |
| physValue | 34377 | 16 | — | 0480-tools-1.js |
| physParse | 34394 | 6 | — | 0480-tools-1.js |
| physSolve | 34406 | 47 | — | 0480-tools-1.js |
| openPhysicsTool | 34453 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 34650 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 34651 | 1 | — | 0480-tools-1.js |
| prRng | 34654 | 5 | — | 0480-tools-1.js |
| prGcd | 34659 | 1 | — | 0480-tools-1.js |
| prQ | 34660 | 1 | — | 0480-tools-1.js |
| prQtext | 34661 | 1 | — | 0480-tools-1.js |
| prPoly | 34664 | 9 | — | 0480-tools-1.js |
| prMake | 34674 | 75 | — | 0480-tools-1.js |
| prSteps | 34750 | 1 | — | 0480-tools-1.js |
| prAsk | 34751 | 6 | — | 0480-tools-1.js |
| prAnswer | 34758 | 8 | — | 0480-tools-1.js |
| prParts | 34767 | 7 | — | 0480-tools-1.js |
| prJudge | 34775 | 23 | — | 0480-tools-1.js |
| prHint | 34799 | 11 | — | 0480-tools-1.js |
| prRedo | 34810 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 34811 | 1 | — | 0480-tools-1.js |
| prRedoDel | 34812 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 34816 | 2 | — | 0480-tools-1.js |
| prIsIT | 34818 | 1 | — | 0480-tools-1.js |
| prSub | 34819 | 1 | — | 0480-tools-1.js |
| prGroup4 | 34820 | 1 | — | 0480-tools-1.js |
| prMakeIT | 34821 | 76 | — | 0480-tools-1.js |
| prAskIT | 34897 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 34923 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 34935 | 18 | — | 0480-tools-1.js |
| prHintIT | 34954 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 34982 | 32 | — | 0480-tools-1.js |
| itGoName | 35130 | 6 | — | 0490-tools-2.js |
| itGo | 35136 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35141 | 23 | — | 0490-tools-2.js |
| openITIndex | 35164 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35178 | 13 | — | 0490-tools-2.js |
| prPrint | 35191 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35201 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35311 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35395 | 1 | — | 0490-tools-2.js |
| cardOf | 35404 | 1 | — | 0490-tools-2.js |
| levelName | 35405 | 1 | — | 0490-tools-2.js |
| openLearn | 35406 | 30 | — | 0490-tools-2.js |
| cardGraph | 35437 | 37 | — | 0490-tools-2.js |
| cardExample | 35478 | 18 | — | 0490-tools-2.js |
| cardSection | 35496 | 1 | — | 0490-tools-2.js |
| symLearned | 35513 | 1 | — | 0490-tools-2.js |
| symDictInto | 35514 | 25 | — | 0490-tools-2.js |
| symExample | 35543 | 7 | — | 0490-tools-2.js |
| symSlider | 35551 | 28 | — | 0490-tools-2.js |
| openSymCard | 35580 | 25 | — | 0490-tools-2.js |
| openSymPractice | 35607 | 33 | — | 0490-tools-2.js |
| openCard | 35641 | 34 | — | 0490-tools-2.js |
| autoArgs | 35676 | 1 | — | 0490-tools-2.js |
| openAutoCard | 35677 | 27 | — | 0490-tools-2.js |
| keyWhere | 35708 | 8 | — | 0490-tools-2.js |
| howShown | 35716 | 1 | — | 0490-tools-2.js |
| howGo | 35717 | 1 | — | 0490-tools-2.js |
| howRow | 35718 | 9 | — | 0490-tools-2.js |
| cardForLine | 35728 | 24 | — | 0490-tools-2.js |
| cardKeys | 35753 | 1 | — | 0490-tools-2.js |
| cardHow | 35758 | 7 | — | 0490-tools-2.js |
| lsE | 35766 | 1 | — | 0490-tools-2.js |
| lsS | 35767 | 1 | — | 0490-tools-2.js |
| ownText | 35769 | 1 | — | 0490-tools-2.js |
| lessonFill | 35780 | 10 | — | 0490-tools-2.js |
| prHow | 35792 | 1 | — | 0490-tools-2.js |
| unitSheet | 35795 | 10 | — | 0490-tools-2.js |
| newestLine | 35808 | 1 | — | 0490-tools-2.js |
| openToolId | 35809 | 1 | — | 0490-tools-2.js |
| open3dTry | 35810 | 7 | — | 0490-tools-2.js |
| needLine | 35817 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 35818 | 36 | — | 0490-tools-2.js |
| openAppCard | 35854 | 9 | — | 0490-tools-2.js |
| ownFormulas | 35873 | 4 | — | 0490-tools-2.js |
| openAreaTool | 35878 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 35886 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 35898 | 8 | — | 0500-lists.js |
| openLists | 35906 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 35930 | 2 | — | 0510-result-actions.js |
| copyActs | 35932 | 1 | — | 0510-result-actions.js |
| valueSheet | 35933 | 6 | — | 0510-result-actions.js |
| resultSheet | 35947 | 11 | — | 0510-result-actions.js |
| shownToEngine | 35960 | 7 | — | 0510-result-actions.js |
| keepResult | 35974 | 53 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36149 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36357 | 36 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36400 | 1 | — | 0520-settings.js |
| updateChips | 36401 | 12 | — | 0520-settings.js |
| fitBar | 36421 | 6 | — | 0520-settings.js |
| fitEntry | 36446 | 27 | — | 0520-settings.js |
| fieldInSight | 36475 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36485 | 10 | — | 0520-settings.js |
| precisionOther | 36496 | 6 | — | 0520-settings.js |
| cycle | 36502 | 7 | — | 0520-settings.js |
| quickNow | 36513 | 1 | — | 0520-settings.js |
| quickSheet | 36514 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 36536 | 6 | — | 0520-settings.js |
| saveSettings | 36547 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 36565 | 5 | — | 0530-about.js |
| shareApp | 36571 | 6 | — | 0530-about.js |
| sendFeedback | 36579 | 9 | — | 0530-about.js |
| openAbout | 36588 | 51 | — | 0530-about.js |
| loadLicenses | 36640 | 10 | — | 0530-about.js |
| openLicenses | 36650 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 36679 | 1 | — | 0540-pro.js |
| proPrompt | 36685 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 36722 | 5 | — | 0540-pro.js |
| openTerms | 36730 | 1 | — | 0540-pro.js |
| cautionLine | 36736 | 4 | — | 0540-pro.js |
| joinSentences | 36741 | 4 | — | 0540-pro.js |
| PRO_FIXED | 36746 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 36758 | 1 | — | 0540-pro.js |
| PRO_LINE | 36760 | 24 | — | 0540-pro.js |
| PRO_INFO | 36785 | 32 | — | 0540-pro.js |
| proFeatures | 36821 | 7 | — | 0540-pro.js |
| proIco | 36851 | 6 | — | 0540-pro.js |
| freeFeatures | 36858 | 6 | — | 0540-pro.js |
| openPro | 36864 | 7 | — | 0540-pro.js |
| proStrip | 36875 | 18 | — | 0540-pro.js |
| fillPro | 36893 | 78 | — | 0540-pro.js |
| buyPro | 36971 | 4 | — | 0540-pro.js |
| restorePro | 36975 | 5 | — | 0540-pro.js |
| proChanged | 36981 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 36997 | 30 | — | 0550-export.js |
| plainNumber | 37032 | 4 | — | 0550-export.js |
| clearHistImport | 37044 | 4 | histImport | 0550-export.js |
| importHistory | 37048 | 6 | histImport | 0550-export.js |
| csvContext | 37069 | 6 | — | 0550-export.js |
| readContext | 37075 | 13 | — | 0550-export.js |
| mapSnapshot | 37088 | 1 | — | 0550-export.js |
| fitFormOk | 37093 | 1 | — | 0550-export.js |
| histArith | 37094 | 1 | — | 0550-export.js |
| histValueOk | 37095 | 1 | — | 0550-export.js |
| saysExact | 37098 | 1 | — | 0550-export.js |
| keptValueOk | 37099 | 1 | — | 0550-export.js |
| histDec | 37107 | 1 | — | 0550-export.js |
| histKindCell | 37115 | 1 | — | 0550-export.js |
| histValueCell | 37123 | 1 | — | 0550-export.js |
| histSolFits | 37126 | 9 | — | 0550-export.js |
| histValueFits | 37138 | 21 | — | 0550-export.js |
| histToolFromFile | 37163 | 15 | — | 0550-export.js |
| exprForm | 37182 | 1 | — | 0550-export.js |
| histKeyExpr | 37183 | 1 | — | 0550-export.js |
| histFromComma | 37185 | 7 | — | 0550-export.js |
| histFromFile | 37196 | 6 | — | 0550-export.js |
| histExprFromFile | 37205 | 4 | — | 0550-export.js |
| histMinute | 37211 | 1 | — | 0550-export.js |
| histFileSame | 37224 | 23 | — | 0550-export.js |
| histAnswerKey | 37250 | 6 | — | 0550-export.js |
| histSameLine | 37259 | 2 | — | 0550-export.js |
| renumberRead | 37265 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37280 | 6 | — | 0550-export.js |
| parseHistoryFile | 37287 | 94 | — | 0550-export.js |
| histCsvKey | 37406 | 1 | — | 0550-export.js |
| readHistoryFile | 37415 | 85 | histPinned | 0550-export.js |
| historyFileText | 37504 | 1 | — | 0550-export.js |
| exportHistory | 37507 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 37538 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 37543 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 37551 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 37561 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 37567 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 37576 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 37594 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 37624 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 37647 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 37654 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 37691 | 7 | — | 0570-back-pause.js |
| resetKeys | 37702 | 5 | — | 0570-back-pause.js |
| resetSheet | 37707 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 37732 | 12 | — | 0570-back-pause.js |
| undoReady | 37746 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 37750 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 37752 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 37755 | 7 | — | 0570-back-pause.js |
| resetAll | 37762 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 37792 | 5 | — | 0570-back-pause.js |
| putBackDefs | 37801 | 23 | — | 0570-back-pause.js |
| defsOf | 37824 | 1 | — | 0570-back-pause.js |
| namesGone | 37826 | 10 | — | 0570-back-pause.js |
| putBackLater | 37839 | 7 | — | 0570-back-pause.js |
| lostSheet | 37848 | 10 | — | 0570-back-pause.js |
| resetUndo | 37858 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 37919 | 7 | — | 0570-back-pause.js |
| backupPartOf | 37928 | 4 | — | 0570-back-pause.js |
| plainObj | 37932 | 1 | — | 0570-back-pause.js |
| keptInner | 37934 | 1 | — | 0570-back-pause.js |
| nameOk | 37936 | 1 | — | 0570-back-pause.js |
| textOk | 37937 | 1 | — | 0570-back-pause.js |
| defVarOk | 37938 | 1 | — | 0570-back-pause.js |
| defFuncOk | 37939 | 1 | — | 0570-back-pause.js |
| symIdsOk | 37942 | 2 | — | 0570-back-pause.js |
| backupValue | 37945 | 57 | — | 0570-back-pause.js |
| backupCheck | 38005 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38054 | 4 | — | 0570-back-pause.js |
| utf8Size | 38079 | 10 | — | 0570-back-pause.js |
| megabytes | 38089 | 1 | — | 0570-back-pause.js |
| groupedInt | 38090 | 1 | — | 0570-back-pause.js |
| backupOver | 38092 | 35 | — | 0570-back-pause.js |
| backupData | 38128 | 24 | — | 0570-back-pause.js |
| backupExport | 38152 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 38189 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38203 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38221 | 13 | — | 0570-back-pause.js |
| backupArrived | 38235 | 7 | — | 0570-back-pause.js |
| backupSheet | 38243 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38273 | 1 | — | 0570-back-pause.js |
| defineEach | 38275 | 13 | — | 0570-back-pause.js |
| backupApply | 38288 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38339 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38340 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38373 | 3 | — | 0580-boot.js |
| activeSkin | 38376 | 1 | — | 0580-boot.js |
| skinFace | 38378 | 6 | — | 0580-boot.js |
| openSettingAt | 38385 | 8 | — | 0580-boot.js |
| openThemes | 38394 | 5 | — | 0580-boot.js |
| closeSkinTip | 38404 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38405 | 21 | skinTip | 0580-boot.js |
| tellBars | 38429 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38439 | 7 | — | 0580-boot.js |
| addKeyHint | 38447 | 4 | — | 0580-boot.js |
| syncKeyHints | 38451 | 6 | — | 0580-boot.js |
| fitKeyHints | 38459 | 13 | — | 0580-boot.js |
| applyTheme | 38473 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38504 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 38529 | 19 | — | 0580-boot.js |
| chooseLanguage | 38551 | 5 | — | 0580-boot.js |
| langAutoLabel | 38557 | 5 | — | 0580-boot.js |
| langAutoNote | 38562 | 1 | — | 0580-boot.js |
| setLanguage | 38563 | 25 | — | 0580-boot.js |
| boot | 38612 | 29 | — | 0580-boot.js |
| startupMark | 38646 | 8 | — | 0580-boot.js |
| startEngine | 38654 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
